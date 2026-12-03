<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const laserActive = ref(false)
const pointerX = ref(-100)
const pointerY = ref(-100)
const pointerVisible = ref(false)

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName.toLowerCase()
  return tag === 'input' || tag === 'textarea' || target.isContentEditable
}

function handleKeydown(event: KeyboardEvent) {
  if (isEditableTarget(event.target)) return
  if (event.metaKey || event.ctrlKey || event.altKey) return

  if (event.key === 'l' || event.key === 'L') {
    laserActive.value = !laserActive.value
    if (!laserActive.value) pointerVisible.value = false
  } else if (event.key === 'Escape' && laserActive.value) {
    laserActive.value = false
    pointerVisible.value = false
  }
}

function handlePointerMove(event: PointerEvent) {
  if (!laserActive.value) return
  pointerX.value = event.clientX
  pointerY.value = event.clientY
  pointerVisible.value = true
}

function handlePointerLeave() {
  pointerVisible.value = false
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointerleave', handlePointerLeave)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('pointermove', handlePointerMove)
  window.removeEventListener('pointerleave', handlePointerLeave)
})
</script>

<template>
  <div v-if="laserActive" class="i484-laser-layer" aria-hidden="true">
    <div
      v-if="pointerVisible"
      class="i484-laser-dot"
      :style="{ transform: `translate3d(${pointerX}px, ${pointerY}px, 0)` }"
    />
    <div class="i484-laser-pill">
      LASER ON · Press L or Esc
    </div>
  </div>
</template>

<style scoped>
.i484-laser-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
}

.i484-laser-dot {
  position: fixed;
  top: -9px;
  left: -9px;
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: var(--slide-laser-color, #ef4444);
  box-shadow:
    0 0 0 4px color-mix(in srgb, var(--slide-laser-color, #ef4444) 28%, transparent),
    0 0 18px color-mix(in srgb, var(--slide-laser-color, #ef4444) 75%, transparent);
  will-change: transform;
}

.i484-laser-pill {
  position: fixed;
  left: 16px;
  bottom: 16px;
  padding: 5px 10px;
  border-radius: 4px;
  background: rgba(17, 17, 19, 0.84);
  color: #ffffff;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.04em;
}
</style>
