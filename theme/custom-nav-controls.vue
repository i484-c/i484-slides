<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const studioOpen = ref(false)
const laserActive = ref(false)

function toggleStudio() {
  window.dispatchEvent(new CustomEvent('i484:toggle-studio'))
}

function toggleLaser() {
  window.dispatchEvent(new CustomEvent('i484:toggle-laser'))
}

function onStateSync(event: Event) {
  const detail = (event as CustomEvent<{ studioOpen: boolean; laserActive: boolean }>).detail
  if (!detail) return
  studioOpen.value = detail.studioOpen
  laserActive.value = detail.laserActive
}

onMounted(() => {
  window.addEventListener('i484:state', onStateSync)
})

onBeforeUnmount(() => {
  window.removeEventListener('i484:state', onStateSync)
})
</script>

<template>
  <div class="w-1px m-2 bg-current opacity-15" />

  <button
    type="button"
    class="slidev-icon-btn i484-nav-chip"
    :class="{ 'is-active': studioOpen }"
    title="フォント・日本語組版 (F)"
    @click="toggleStudio"
  >
    フォント
  </button>

  <button
    type="button"
    class="slidev-icon-btn i484-nav-chip"
    :class="{ 'is-active': laserActive }"
    title="レーザーポインター (L)"
    @click="toggleLaser"
  >
    レーザー
  </button>
</template>

<style scoped>
.i484-nav-chip {
  font-family: "Hiragino Kaku Gothic ProN", "IBM Plex Sans JP", sans-serif;
  font-size: 12px;
  font-weight: 500;
  padding: 0 8px;
  height: 32px;
  line-height: 32px;
  white-space: nowrap;
  border-radius: 4px;
  width: auto !important;
}

.i484-nav-chip.is-active {
  background: currentColor;
  color: var(--slide-bg, #141413);
  font-weight: 700;
}
</style>
