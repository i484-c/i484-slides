<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import FontStudio from './components/FontStudio.vue'

const laserActive = ref(false)
const studioOpen = ref(false)
const pointerX = ref(-100)
const pointerY = ref(-100)
const pointerVisible = ref(false)

const UI_JA_TITLES: Record<string, string> = {
  'Enter fullscreen': '全画面表示',
  'Exit fullscreen': '全画面を終了',
  'Go to previous slide': '前のスライドへ',
  'Go to next slide': '次のスライドへ',
  'Show slide overview': 'スライド一覧 (O)',
  'Hide slide overview': 'スライド一覧を閉じる',
  'Toggle camera view': 'カメラ表示を切替',
  'Record video': '録画を開始',
  'Select recording device': '録画デバイスを選択',
  'Show drawing toolbar': '手書き描画ツールを表示',
  'Hide drawing toolbar': '手書き描画ツールを隠す',
  'Presenter Mode': '発表者モード',
  'Play Mode': 'スライド再生モード',
  'Show editor': 'エディタを表示',
  'Hide editor': 'エディタを隠す',
  'Browser Exporter': 'PDF / 画像エクスポート',
  'Download as PDF': 'PDF をダウンロード',
  'Show info': 'スライド情報',
  'Change sync settings': '同期設定',
  'More Options': 'その他の設定',
  'Toggle Presenter Layout': '発表者レイアウトを切替',
  'Switch to dark mode': 'ダークモードに切替',
  'Switch to light mode': 'ライトモードに切替',
}

const UI_JA_TEXTS: Record<string, string> = {
  'Invert': '色反転',
  'Brightness': '明るさ',
  'Contrast': 'コントラスト',
  'Saturation': '彩度',
  'Sepia': 'セピア',
  'Hue Rotate': '色相回転',
  'Cursor Style': 'カーソル表示',
  'Cursor': '通常',
  'Laser': 'レーザー',
  'Slide Scale': '表示倍率',
  'Fit': '画面に合わせる',
  'Wake Lock': 'スリープ防止',
  'Hide Idle Cursor': '待機時カーソル非表示',
  'Sync Mode': '同期モード',
  'Bidirectional Sync': '双方向同期',
  'Receive Only': '受信のみ',
  'Send Only': '送信のみ',
  'Disable': '無効',
  'Slides navigation syncing for': 'スライド操作の同期対象：',
  'presenter': '発表者',
  'viewer': '閲覧者',
}

let uiObserver: MutationObserver | null = null

function localizeSlidevUi() {
  const elements = document.querySelectorAll<HTMLElement>('[title], [aria-label]')
  for (const el of elements) {
    if (el.closest('.slidev-layout')) continue
    const title = el.getAttribute('title')
    if (title && UI_JA_TITLES[title]) {
      el.setAttribute('title', UI_JA_TITLES[title])
    }
    const aria = el.getAttribute('aria-label')
    if (aria && UI_JA_TITLES[aria]) {
      el.setAttribute('aria-label', UI_JA_TITLES[aria])
    }
  }

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  let current = walker.nextNode()
  while (current) {
    const parent = current.parentElement
    if (parent && !parent.closest('.slidev-layout, .i484-studio-drawer, script, style')) {
      const raw = current.nodeValue
      if (raw) {
        const trimmed = raw.trim()
        const translated = UI_JA_TEXTS[trimmed]
        if (translated) {
          current.nodeValue = raw.replace(trimmed, translated)
        }
      }
    }
    current = walker.nextNode()
  }
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName.toLowerCase()
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable
}

function broadcastState() {
  window.dispatchEvent(new CustomEvent('i484:state', {
    detail: { studioOpen: studioOpen.value, laserActive: laserActive.value },
  }))
}

function toggleStudio() {
  studioOpen.value = !studioOpen.value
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
    toggleStudio()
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

watch([studioOpen, laserActive], broadcastState)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointerleave', handlePointerLeave)
  window.addEventListener('i484:toggle-studio', toggleStudio)
  window.addEventListener('i484:toggle-laser', toggleLaser)
  broadcastState()

  localizeSlidevUi()
  uiObserver = new MutationObserver(() => localizeSlidevUi())
  uiObserver.observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['title', 'aria-label'],
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('pointermove', handlePointerMove)
  window.removeEventListener('pointerleave', handlePointerLeave)
  window.removeEventListener('i484:toggle-studio', toggleStudio)
  window.removeEventListener('i484:toggle-laser', toggleLaser)
  uiObserver?.disconnect()
})
</script>

<template>
  <!-- Font & Japanese Typography Studio Drawer (toggled via Nav bar or F key) -->
  <FontStudio :open="studioOpen" @close="studioOpen = false" />

  <!-- Clean Laser Pointer Overlay (no intrusive banner; state shown in nav bar) -->
  <div v-if="laserActive" class="i484-laser-layer" aria-hidden="true">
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
