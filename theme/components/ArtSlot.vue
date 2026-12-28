<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useSlideContext } from '@slidev/client'

let slotInstanceCounter = 0

const props = withDefaults(defineProps<{
  svg: string
  mood?: 'morning' | 'day' | 'dusk' | 'night'
  autoPalette?: boolean
  transitionName?: string
  fit?: 'cover' | 'contain' | 'fill'
  focusSteps?: string[]
  revealDepth?: boolean
  bleed?: boolean
}>(), {
  autoPalette: false,
  fit: 'cover',
  revealDepth: false,
  bleed: false,
})

const { $clicks } = useSlideContext()
const containerRef = ref<HTMLElement | null>(null)
const instancePrefix = `i484-slot-${++slotInstanceCounter}-`

const stepCount = computed(() => {
  if (props.focusSteps && props.focusSteps.length > 1) return props.focusSteps.length
  if (props.revealDepth) return 5
  return 1
})

const clickIndex = computed(() => {
  const raw = Number($clicks?.value ?? 0)
  return Math.max(0, Math.min(raw, Math.max(0, stepCount.value - 1)))
})

const currentFocusGroup = computed(() => {
  if (!props.focusSteps || props.focusSteps.length === 0) return undefined
  const val = props.focusSteps[clickIndex.value] ?? '*'
  return val
})

function sanitizeAndPrefixSvg(raw: string, prefix: string): string {
  if (!raw) return ''
  // Strip <script> and <foreignObject> blocks
  let out = raw
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<foreignObject\b[^>]*>[\s\S]*?<\/foreignObject>/gi, '')
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\b(?:xlink:)?href\s*=\s*(?:"\s*javascript:[^"]*"|'\s*javascript:[^']*')/gi, '')

  // Prefix all IDs & internal references to prevent inline collisions across slides
  const ids = [...new Set([...out.matchAll(/\bid\s*=\s*(?:"([^"]+)"|'([^']+)')/g)].map((m) => m[1] ?? m[2]))]
  for (const oldId of ids) {
    const nextId = `${prefix}${oldId}`
    const esc = oldId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    out = out
      .replace(new RegExp(`(\\bid\\s*=\\s*)(["'])${esc}\\2`, 'g'), (_, p1, q) => `${p1}${q}${nextId}${q}`)
      .replace(new RegExp(`url\\(\\s*(["']?)#${esc}\\1\\s*\\)`, 'g'), (_, q) => `url(${q}#${nextId}${q})`)
      .replace(new RegExp(`(\\b(?:xlink:)?href\\s*=\\s*)(["'])#${esc}\\2`, 'g'), (_, p1, q) => `${p1}${q}#${nextId}${q}`)
  }

  const preserve =
    props.fit === 'contain' ? 'xMidYMid meet' : props.fit === 'fill' ? 'none' : 'xMidYMid slice'
  out = out.replace(/<svg\b([^>]*)>/i, (_m, attrs) => {
    const cleaned = attrs
      .replace(/\s+preserveAspectRatio\s*=\s*(?:"[^"]*"|'[^']*')/gi, '')
      .replace(/\s+width\s*=\s*(?:"[^"]*"|'[^']*')/gi, '')
      .replace(/\s+height\s*=\s*(?:"[^"]*"|'[^']*')/gi, '')
    return `<svg${cleaned} width="100%" height="100%" preserveAspectRatio="${preserve}">`
  })
  return out
}

const sanitizedSvg = computed(() => sanitizeAndPrefixSvg(props.svg, instancePrefix))

const wrapperStyle = computed(() => {
  const s: Record<string, string> = {}
  if (props.transitionName) s.viewTransitionName = props.transitionName
  return s
})

function syncInteractiveClasses() {
  const root = containerRef.value
  if (!root) return
  const fg = currentFocusGroup.value
  const active = Boolean(fg && fg !== '*')
  for (const el of root.querySelectorAll('[data-group]')) {
    el.classList.toggle('is-art-focused', Boolean(active && el.getAttribute('data-group') === fg))
  }
  if (props.revealDepth) {
    const maxDepth = clickIndex.value
    for (const el of root.querySelectorAll('[data-depth]')) {
      const d = Number(el.getAttribute('data-depth'))
      if (Number.isFinite(d)) {
        ;(el as HTMLElement).style.opacity = d <= maxDepth ? '1' : '0'
      }
    }
  }
}

onMounted(syncInteractiveClasses)
watch([clickIndex, sanitizedSvg, () => props.revealDepth], () => {
  requestAnimationFrame(syncInteractiveClasses)
})
</script>

<template>
  <div
    ref="containerRef"
    class="i484-art-slot"
    :class="{
      'is-auto-palette': autoPalette,
      'is-bleed': bleed,
    }"
    :data-mood="mood"
    :data-focus-group="currentFocusGroup"
    :style="wrapperStyle"
  >
    <div v-if="stepCount > 1" class="i484-art-clicks" aria-hidden="true">
      <span v-for="idx in stepCount - 1" :key="idx" v-click="idx" />
    </div>
    <div class="i484-art-svg-host" v-html="sanitizedSvg" />
  </div>
</template>

<style scoped>
.i484-art-slot {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.i484-art-slot.is-bleed {
  position: absolute;
  inset: 0;
}

.i484-art-clicks {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
}

.i484-art-svg-host {
  width: 100%;
  height: 100%;
}

.i484-art-svg-host :deep(svg) {
  display: block;
  width: 100%;
  height: 100%;
}

.i484-art-slot :deep([data-group]),
.i484-art-slot :deep([data-depth]) {
  transition: opacity var(--slide-duration-base) var(--slide-ease-glide), filter var(--slide-duration-base) var(--slide-ease-glide);
}

.i484-art-slot[data-focus-group]:not([data-focus-group=""]):not([data-focus-group="*"]) :deep([data-group]) {
  opacity: 0.25;
  filter: saturate(0.2);
}

.i484-art-slot[data-focus-group]:not([data-focus-group=""]):not([data-focus-group="*"]) :deep([data-group].is-art-focused) {
  opacity: 1;
  filter: none;
}
</style>
