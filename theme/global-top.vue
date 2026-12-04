<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { localizeSlidevUi } from './i18n/slidev-ja'

const LASER_SIZE_STORAGE_KEY = 'i484-laser-size'
const DEFAULT_LASER_SIZE = 10
const IS_JA = typeof navigator === 'undefined' || /^ja\b/i.test(navigator.language || 'ja')

let uiObserver: MutationObserver | null = null

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName.toLowerCase()
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable
}

function getSavedLaserSize(): number {
  try {
    const raw = localStorage.getItem(LASER_SIZE_STORAGE_KEY)
    const parsed = raw ? Number(raw) : Number.NaN
    if (Number.isFinite(parsed) && parsed >= 6 && parsed <= 32) {
      return parsed
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_LASER_SIZE
}

function applyLaserSize(size: number) {
  document.documentElement.style.setProperty('--i484-laser-size', `${size}px`)
  try {
    localStorage.setItem(LASER_SIZE_STORAGE_KEY, String(size))
  } catch {
    // ignore storage errors
  }
}

function makeNativePopoverDraggable(menuEl: HTMLElement) {
  if (menuEl.dataset.i484Draggable === '1') return
  menuEl.dataset.i484Draggable = '1'

  const handle = document.createElement('div')
  handle.className = 'i484-native-drag-handle'
  handle.title = IS_JA ? 'ドラッグして移動' : 'Drag to move'

  const label = document.createElement('span')
  label.textContent = IS_JA ? '⋮⋮ ドラッグで移動' : '⋮⋮ Drag to move'
  handle.appendChild(label)

  const resetBtn = document.createElement('button')
  resetBtn.type = 'button'
  resetBtn.className = 'i484-native-drag-reset'
  resetBtn.textContent = IS_JA ? '位置を戻す' : 'Reset'
  resetBtn.style.display = 'none'
  handle.appendChild(resetBtn)

  let offsetX = 0
  let offsetY = 0
  let startX = 0
  let startY = 0
  let originX = 0
  let originY = 0
  let isDragging = false

  const updateTransform = () => {
    menuEl.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`
    resetBtn.style.display = offsetX !== 0 || offsetY !== 0 ? 'inline-block' : 'none'
  }

  resetBtn.addEventListener('pointerdown', (e) => e.stopPropagation())
  resetBtn.addEventListener('click', (e) => {
    e.stopPropagation()
    offsetX = 0
    offsetY = 0
    updateTransform()
  })

  const onMove = (e: PointerEvent) => {
    if (!isDragging) return
    offsetX = originX + (e.clientX - startX)
    offsetY = originY + (e.clientY - startY)
    updateTransform()
  }

  const onUp = () => {
    if (!isDragging) return
    isDragging = false
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
  }

  handle.addEventListener('pointerdown', (e) => {
    if ((e.target as HTMLElement)?.closest('button')) return
    e.preventDefault()
    e.stopPropagation()
    isDragging = true
    startX = e.clientX
    startY = e.clientY
    originX = offsetX
    originY = offsetY
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
  })
  handle.addEventListener('click', (e) => e.stopPropagation())

  menuEl.insertBefore(handle, menuEl.firstChild)
}

function injectLaserSizeControl(menuEl: HTMLElement) {
  if (menuEl.querySelector('.i484-laser-size-row')) return

  // Find the FormItem row containing "カーソル表示" or "Cursor Style"
  const candidates = menuEl.querySelectorAll<HTMLElement>('div, label, span')
  let cursorRow: HTMLElement | null = null
  for (const el of candidates) {
    const text = el.textContent?.trim()
    if (text === 'カーソル表示' || text === 'Cursor Style') {
      // Walk up to the direct child of the Settings flex container
      let cur: HTMLElement | null = el
      while (cur && cur.parentElement && cur.parentElement !== menuEl) {
        if (cur.parentElement.classList.contains('flex-col') || cur.parentElement.getAttribute('flex')?.includes('col')) {
          cursorRow = cur
          break
        }
        cur = cur.parentElement
      }
      if (cursorRow) break
    }
  }
  if (!cursorRow || !cursorRow.parentElement) return

  const currentSize = getSavedLaserSize()

  const row = document.createElement('div')
  row.className = 'i484-laser-size-row'
  row.addEventListener('click', (e) => e.stopPropagation())
  row.addEventListener('pointerdown', (e) => e.stopPropagation())

  const labelWrap = document.createElement('span')
  labelWrap.className = 'i484-laser-size-label'
  labelWrap.textContent = IS_JA ? 'レーザーサイズ' : 'Laser Size'

  const rightWrap = document.createElement('div')
  rightWrap.className = 'i484-laser-size-controls'

  const previewDot = document.createElement('span')
  previewDot.className = 'i484-laser-size-dot'
  const updatePreview = (val: number) => {
    const visual = Math.min(val, 20)
    previewDot.style.width = `${visual}px`
    previewDot.style.height = `${visual}px`
    valueText.textContent = `${val}px`
  }

  const slider = document.createElement('input')
  slider.type = 'range'
  slider.min = '6'
  slider.max = '32'
  slider.step = '2'
  slider.value = String(currentSize)
  slider.className = 'i484-laser-size-slider'
  slider.setAttribute('aria-label', 'レーザーサイズ')

  const valueText = document.createElement('span')
  valueText.className = 'i484-laser-size-val'

  updatePreview(currentSize)

  slider.addEventListener('input', () => {
    const val = Number(slider.value)
    applyLaserSize(val)
    updatePreview(val)
  })

  rightWrap.appendChild(previewDot)
  rightWrap.appendChild(slider)
  rightWrap.appendChild(valueText)
  row.appendChild(labelWrap)
  row.appendChild(rightWrap)

  cursorRow.insertAdjacentElement('afterend', row)
}

function enhanceSlidevUi() {
  if (IS_JA) localizeSlidevUi()
  const nativeMenus = document.querySelectorAll<HTMLElement>('.z-menu:not(.i484-popover-shell)')
  for (const menuEl of nativeMenus) {
    makeNativePopoverDraggable(menuEl)
    injectLaserSizeControl(menuEl)
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (isEditableTarget(event.target)) return
  if (event.metaKey || event.ctrlKey || event.altKey) return

  if (event.key === 'f' || event.key === 'F') {
    window.dispatchEvent(new CustomEvent('i484:toggle-studio'))
  }
}

onMounted(() => {
  applyLaserSize(getSavedLaserSize())
  window.addEventListener('keydown', handleKeydown)

  enhanceSlidevUi()
  uiObserver = new MutationObserver(() => enhanceSlidevUi())
  uiObserver.observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['title', 'aria-label', 'placeholder'],
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  uiObserver?.disconnect()
})
</script>

<template>
  <span class="hidden" aria-hidden="true" />
</template>
