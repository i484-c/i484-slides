<script setup lang="ts">
import { computed, provide } from 'vue'
import { useSlideContext } from '@slidev/client'

export interface CameraStop {
  id: string
  x?: number
  y?: number
  scale?: number
  rotate?: number
  label?: string
}

const props = withDefaults(defineProps<{
  stops: CameraStop[]
  showHud?: boolean
}>(), {
  showHud: true,
})

const { $clicks } = useSlideContext()

const currentIndex = computed(() => {
  const raw = Number($clicks?.value ?? 0)
  if (props.stops.length === 0) return 0
  return Math.max(0, Math.min(raw, props.stops.length - 1))
})

const currentStop = computed<CameraStop>(() => {
  return props.stops[currentIndex.value] ?? { id: 'overview', x: 0, y: 0, scale: 1, rotate: 0 }
})

const worldStyle = computed(() => {
  const x = currentStop.value.x ?? 0
  const y = currentStop.value.y ?? 0
  const scale = currentStop.value.scale ?? 1
  const rotate = currentStop.value.rotate ?? 0
  return {
    transform: `scale(${scale}) translate(${-x}px, ${-y}px) rotate(${rotate}deg)`,
  }
})

const activeId = computed(() => currentStop.value.id)
provide('i484-camera-active-id', activeId)
</script>

<template>
  <div class="i484-camera-stage">
    <!-- Hidden click markers so Slidev advances camera stops with Next key -->
    <div class="i484-camera-clicks" aria-hidden="true">
      <span v-for="idx in Math.max(0, stops.length - 1)" :key="idx" v-click="idx" />
    </div>

    <div class="i484-camera-world" :style="worldStyle">
      <slot />
    </div>

    <div v-if="showHud && stops.length > 1" class="i484-camera-hud i484-screen-only">
      <span class="i484-camera-step i484-mono">
        {{ String(currentIndex + 1).padStart(2, '0') }}/{{ String(stops.length).padStart(2, '0') }}
      </span>
      <span v-if="currentStop.label" class="i484-camera-label">
        {{ currentStop.label }}
      </span>
      <span class="i484-camera-dots">
        <span
          v-for="(stop, idx) in stops"
          :key="stop.id + idx"
          class="i484-camera-dot"
          :class="{ 'is-active': idx === currentIndex }"
        />
      </span>
    </div>
  </div>
</template>

<style scoped>
.i484-camera-stage {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-image: radial-gradient(color-mix(in srgb, var(--slide-fg) 10%, transparent) 1px, transparent 1px);
  background-size: 24px 24px;
}

.i484-camera-clicks {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
}

.i484-camera-world {
  position: relative;
  width: 100%;
  height: 100%;
  transform-origin: center center;
  transition: transform var(--slide-duration-camera) var(--slide-ease);
  will-change: transform;
}

.i484-camera-hud {
  position: absolute;
  right: 16px;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px;
  border-radius: var(--slide-radius-sm);
  background: color-mix(in srgb, var(--slide-surface) 90%, transparent);
  border: 1px solid var(--slide-border);
  font-size: var(--slide-text-xs);
  color: var(--slide-fg);
  backdrop-filter: blur(6px);
}

.i484-camera-step {
  color: var(--slide-accent);
  font-weight: 700;
}

.i484-camera-label {
  font-weight: 600;
}

.i484-camera-dots {
  display: inline-flex;
  gap: 5px;
  align-items: center;
}

.i484-camera-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--slide-border-strong);
  transition: background var(--slide-duration-fast) var(--slide-ease), transform var(--slide-duration-fast) var(--slide-ease);
}

.i484-camera-dot.is-active {
  background: var(--slide-accent);
  transform: scale(1.35);
}
</style>
