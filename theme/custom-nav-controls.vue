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
    <span>フォント</span>
    <span v-if="studioOpen" class="i484-nav-indicator" />
  </button>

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
  font-family: "Hiragino Kaku Gothic ProN", "IBM Plex Sans JP", sans-serif;
  font-size: 12px;
  font-weight: 500;
  padding: 0 9px;
  height: 32px;
  line-height: 32px;
  white-space: nowrap;
  border-radius: 4px;
  width: auto !important;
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
</style>
