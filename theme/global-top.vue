<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import FontStudio from './components/FontStudio.vue'

const laserActive = ref(false)
const studioOpen = ref(false)
const pointerX = ref(-100)
const pointerY = ref(-100)
const pointerVisible = ref(false)

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName.toLowerCase()
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable
}

function handleKeydown(event: KeyboardEvent) {
  if (isEditableTarget(event.target)) return
  if (event.metaKey || event.ctrlKey || event.altKey) return

  if (event.key === 'l' || event.key === 'L') {
    laserActive.value = !laserActive.value
    if (!laserActive.value) pointerVisible.value = false
  } else if (event.key === 'f' || event.key === 'F') {
    studioOpen.value = !studioOpen.value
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

function openRoute(pathname: string, newTab = false) {
  if (typeof window === 'undefined') return
  const url = `${window.location.origin}${pathname}`
  if (newTab) window.open(url, '_blank', 'noopener')
  else window.location.href = url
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
  <!-- Japanese Quick Toolbar (subtle hover reveal, hidden in print/PDF) -->
  <nav class="i484-jp-bar i484-screen-only" aria-label="スライド操作バー">
    <button type="button" :class="{ 'is-on': studioOpen }" @click="studioOpen = !studioOpen">
      フォント (F)
    </button>
    <button type="button" :class="{ 'is-on': laserActive }" @click="laserActive = !laserActive">
      レーザー (L)
    </button>
    <button type="button" @click="openRoute('/overview')">
      一覧 (O)
    </button>
    <button type="button" @click="openRoute('/presenter', true)">
      発表者画面
    </button>
    <button type="button" @click="openRoute('/export', true)">
      PDF出力
    </button>
  </nav>

  <!-- Font & Japanese Typography Studio Drawer -->
  <FontStudio :open="studioOpen" @close="studioOpen = false" />

  <!-- Laser Pointer Overlay -->
  <div v-if="laserActive" class="i484-laser-layer" aria-hidden="true">
    <div
      v-if="pointerVisible"
      class="i484-laser-dot"
      :style="{ transform: `translate3d(${pointerX}px, ${pointerY}px, 0)` }"
    />
    <div class="i484-laser-pill">
      レーザー ON · L または Esc で解除
    </div>
  </div>
</template>

<style scoped>
.i484-jp-bar {
  position: fixed;
  right: 16px;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  border-radius: 4px;
  background: rgba(20, 20, 19, 0.82);
  border: 1px solid rgba(242, 241, 236, 0.16);
  backdrop-filter: blur(8px);
  z-index: 9998;
  opacity: 0.16;
  transition: opacity 180ms ease;
  font-family: "Hiragino Kaku Gothic ProN", "IBM Plex Sans JP", sans-serif;
}

.i484-jp-bar:hover,
.i484-jp-bar:focus-within {
  opacity: 1;
}

.i484-jp-bar button {
  background: transparent;
  border: none;
  color: #f2f1ec;
  font-size: 11.5px;
  padding: 5px 9px;
  border-radius: 3px;
  cursor: pointer;
  white-space: nowrap;
}

.i484-jp-bar button:hover {
  background: rgba(242, 241, 236, 0.14);
}

.i484-jp-bar button.is-on {
  background: #f2f1ec;
  color: #141413;
  font-weight: 700;
}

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
  font-family: "Hiragino Kaku Gothic ProN", ui-monospace, monospace;
  font-size: 11px;
  letter-spacing: 0.04em;
}
</style>
