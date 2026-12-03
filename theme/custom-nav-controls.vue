<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import FontStudio from './components/FontStudio.vue'

const menuWrapper = ref<HTMLDivElement>()
const studioOpen = ref(false)
const laserActive = ref(false)

function toggleStudio() {
  studioOpen.value = !studioOpen.value
}

function toggleLaser() {
  window.dispatchEvent(new CustomEvent('i484:toggle-laser'))
}

function onStateSync(event: Event) {
  const detail = (event as CustomEvent<{ laserActive: boolean }>).detail
  if (!detail) return
  laserActive.value = detail.laserActive
}

function onGlobalToggleStudio() {
  studioOpen.value = !studioOpen.value
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && studioOpen.value) {
    studioOpen.value = false
  }
}

watch(studioOpen, (isOpen) => {
  window.dispatchEvent(new CustomEvent('i484:studio-open', { detail: { open: isOpen } }))
})

onMounted(() => {
  window.addEventListener('i484:state', onStateSync)
  window.addEventListener('i484:toggle-studio', onGlobalToggleStudio)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('i484:state', onStateSync)
  window.removeEventListener('i484:toggle-studio', onGlobalToggleStudio)
  window.removeEventListener('keydown', onKeydown)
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
      class="bg-main text-main shadow-xl absolute bottom-10 right-0 py-2 i484-popover-shell"
      border="~ main rounded-md"
      @click.stop
      @pointerdown.stop
    >
      <FontStudio :open="studioOpen" />
    </div>
  </div>

  <button
    type="button"
    class="slidev-icon-btn i484-nav-chip"
    :class="{ 'is-active is-laser': laserActive }"
    title="レーザーポインター (L)"
    @click="toggleLaser"
  >
    <span>レーザー</span>
    <span v-if="laserActive" class="i484-nav-indicator is-laser" />
  </button>
</template>

<style scoped>
.i484-nav-chip {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: "Hiragino Kaku Gothic ProN", "IBM Plex Sans JP", sans-serif;
  font-size: 12px;
  font-weight: 500;
  padding: 0 9px;
  height: 32px;
  line-height: 1;
  white-space: nowrap;
  border-radius: 4px;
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
  border-radius: 999px;
  background: currentColor;
}

.i484-nav-indicator.is-laser {
  background: #ef4444;
}

.i484-nav-front {
  position: relative;
  z-index: 40;
}

.i484-popover-shell {
  z-index: 50;
  cursor: default !important;
}

.i484-studio-backdrop {
  position: fixed;
  inset: 0;
  z-index: 10;
  background: transparent;
  cursor: default !important;
}
</style>
