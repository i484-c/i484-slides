<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { localizeSlidevUi } from './i18n/slidev-ja'

const laserActive = ref(false)
const studioOpen = ref(false)
const pointerX = ref(-100)
const pointerY = ref(-100)
const pointerVisible = ref(false)

let uiObserver: MutationObserver | null = null

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName.toLowerCase()
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable
}

function broadcastState() {
  window.dispatchEvent(new CustomEvent('i484:state', {
    detail: { laserActive: laserActive.value },
  }))
}

function toggleLaser() {
  laserActive.value = !laserActive.value
  if (!laserActive.value) pointerVisible.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (isEditableTarget(event.target)) return
  if (event.metaKey || event.ctrlKey || event.altKey) return

  if (event.key === 'l' || event.key === 'L') {
    toggleLaser()
  } else if (event.key === 'f' || event.key === 'F') {
    window.dispatchEvent(new CustomEvent('i484:toggle-studio'))
  } else if (event.key === 'Escape' && laserActive.value) {
    laserActive.value = false
    pointerVisible.value = false
  }
}

function onStudioOpen(event: Event) {
  const detail = (event as CustomEvent<{ open: boolean }>).detail
  studioOpen.value = Boolean(detail?.open)
  if (studioOpen.value) {
    pointerVisible.value = false
  }
}

function handlePointerMove(event: PointerEvent) {
  if (!laserActive.value || studioOpen.value) return
  pointerX.value = event.clientX
  pointerY.value = event.clientY
  pointerVisible.value = true
}

function handlePointerLeave() {
  pointerVisible.value = false
}

watch(laserActive, broadcastState)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointerleave', handlePointerLeave)
  window.addEventListener('i484:toggle-laser', toggleLaser)
  window.addEventListener('i484:studio-open', onStudioOpen)
  broadcastState()

  localizeSlidevUi()
  uiObserver = new MutationObserver(() => localizeSlidevUi())
  uiObserver.observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['title', 'aria-label', 'placeholder'],
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('pointermove', handlePointerMove)
  window.removeEventListener('pointerleave', handlePointerLeave)
  window.removeEventListener('i484:toggle-laser', toggleLaser)
  window.removeEventListener('i484:studio-open', onStudioOpen)
  uiObserver?.disconnect()
})
</script>

<template>
  <!-- Clean Laser Pointer Overlay (paused automatically while FontStudio is open) -->
  <div v-if="laserActive && !studioOpen" class="i484-laser-layer" aria-hidden="true">
    <div
      v-if="pointerVisible"
      class="i484-laser-dot"
      :style="{ transform: `translate3d(${pointerX}px, ${pointerY}px, 0)` }"
    />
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
  top: -7px;
  left: -7px;
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: var(--slide-laser-color, #ef4444);
  box-shadow:
    0 0 0 3px color-mix(in srgb, var(--slide-laser-color, #ef4444) 32%, transparent),
    0 0 14px color-mix(in srgb, var(--slide-laser-color, #ef4444) 85%, transparent);
  will-change: transform;
}
</style>
