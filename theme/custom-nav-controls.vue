<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import FontStudio from './components/FontStudio.vue'

const menuWrapper = ref<HTMLDivElement>()
const studioOpen = ref(false)
const dragX = ref(0)
const dragY = ref(0)
const dragging = ref(false)

let startPointerX = 0
let startPointerY = 0
let originDragX = 0
let originDragY = 0

function toggleStudio() {
  studioOpen.value = !studioOpen.value
}

function resetPosition() {
  dragX.value = 0
  dragY.value = 0
}

function startDrag(event: PointerEvent) {
  if ((event.target as HTMLElement)?.closest('button')) return
  event.preventDefault()
  event.stopPropagation()
  dragging.value = true
  startPointerX = event.clientX
  startPointerY = event.clientY
  originDragX = dragX.value
  originDragY = dragY.value
  window.addEventListener('pointermove', onDragMove)
  window.addEventListener('pointerup', onDragEnd)
}

function onDragMove(event: PointerEvent) {
  if (!dragging.value) return
  dragX.value = originDragX + (event.clientX - startPointerX)
  dragY.value = originDragY + (event.clientY - startPointerY)
}

function onDragEnd() {
  dragging.value = false
  window.removeEventListener('pointermove', onDragMove)
  window.removeEventListener('pointerup', onDragEnd)
}

function onGlobalToggleStudio() {
  studioOpen.value = !studioOpen.value
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && studioOpen.value) {
    studioOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('i484:toggle-studio', onGlobalToggleStudio)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('i484:toggle-studio', onGlobalToggleStudio)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('pointermove', onDragMove)
  window.removeEventListener('pointerup', onDragEnd)
})
</script>

<template>
  <div class="w-1px m-2 bg-current opacity-15" />

  <!-- Matches Slidev native MenuButton.vue popover placement (above bottom nav bar) -->
  <div ref="menuWrapper" class="flex items-center relative">
    <!-- Backdrop inside the same stacking context, behind the popover and above the slide -->
    <div
      v-if="studioOpen"
      class="i484-studio-backdrop"
      @click.stop="studioOpen = false"
      @pointerdown.stop
      @wheel.stop
    />

    <button
      type="button"
      class="slidev-icon-btn i484-nav-chip i484-nav-front"
      :class="{ 'is-active': studioOpen }"
      title="フォント・日本語組版 (F)"
      @click="toggleStudio"
    >
      <span>フォント</span>
      <span v-if="studioOpen" class="i484-nav-indicator" />
    </button>

    <div
      v-if="studioOpen"
      class="bg-main text-main shadow-xl absolute bottom-10 right-0 pb-2 i484-popover-shell"
      :class="{ 'is-dragging': dragging }"
      border="~ main rounded-md"
      :style="{ transform: `translate3d(${dragX}px, ${dragY}px, 0)` }"
      @click.stop
      @pointerdown.stop
    >
      <div
        class="i484-drag-header"
        title="ドラッグして移動"
        @pointerdown="startDrag"
      >
        <span class="i484-drag-title">
          <span class="i484-drag-grip" aria-hidden="true">⋮⋮</span>
          <span>フォント・組版</span>
        </span>
        <span class="flex items-center gap-1">
          <button
            v-if="dragX !== 0 || dragY !== 0"
            type="button"
            class="i484-head-btn"
            title="元の位置に戻す"
            @click="resetPosition"
          >
            戻す
          </button>
          <button
            type="button"
            class="i484-head-btn"
            title="閉じる (Esc)"
            @click="studioOpen = false"
          >
            ✕
          </button>
        </span>
      </div>
      <FontStudio :open="studioOpen" />
    </div>
  </div>
</template>

<style scoped>
.i484-nav-chip {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--slide-font-sans, "YuGothic", "Hiragino Kaku Gothic ProN", sans-serif);
  font-size: 12px;
  font-weight: 500;
  padding: 0 9px;
  height: 32px;
  line-height: 1;
  white-space: nowrap;
  border-radius: var(--slide-radius, 2px);
  width: auto !important;
  margin-top: auto;
  margin-bottom: auto;
}

.i484-nav-chip.is-active {
  font-weight: 700;
  background: rgba(128, 128, 128, 0.22);
}

.i484-nav-indicator {
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 2px;
  height: 2.5px;
  border-radius: var(--slide-radius-sm, 1px);
  background: currentColor;
}

.i484-nav-front {
  position: relative;
  z-index: 40;
}

.i484-popover-shell {
  z-index: 50;
  cursor: default !important;
  will-change: transform;
}

.i484-popover-shell.is-dragging {
  user-select: none;
}

.i484-drag-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px 6px 12px;
  margin-bottom: 4px;
  border-bottom: 1px solid rgba(128, 128, 128, 0.16);
  cursor: grab;
  user-select: none;
  font-family: var(--slide-font-sans, "YuGothic", "Hiragino Kaku Gothic ProN", sans-serif);
  font-size: 11.5px;
}

.i484-drag-header:active {
  cursor: grabbing;
}

.i484-drag-title {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  opacity: 0.78;
}

.i484-drag-grip {
  letter-spacing: -1px;
  opacity: 0.55;
  font-size: 12px;
}

.i484-head-btn {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 11px;
  padding: 2px 5px;
  border-radius: var(--slide-radius-sm, 1px);
  cursor: pointer;
  opacity: 0.65;
}

.i484-head-btn:hover {
  background: rgba(128, 128, 128, 0.16);
  opacity: 1;
}

.i484-studio-backdrop {
  position: fixed;
  inset: 0;
  z-index: 10;
  background: transparent;
  cursor: default !important;
}
</style>
