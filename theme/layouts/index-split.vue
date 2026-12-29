<script setup lang="ts">
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = withDefaults(defineProps<{
  number?: string | number
  kicker?: string
  title?: string
  subtitle?: string
  asideWidth?: 'narrow' | 'wide'
  contentAlign?: 'center' | 'top'
  tone?: 'default' | 'invert'
  step?: boolean
  footer?: string
  hideFooter?: boolean
}>(), {
  asideWidth: 'narrow',
  contentAlign: 'center',
  tone: 'default',
  step: false,
})

const { $clicks, $frontmatter, $page, $slidev } = useSlideContext()
const contentVisible = computed(() => !props.step || Number($clicks?.value ?? 0) >= 1)
</script>

<template>
  <div
    class="slidev-layout i484-index-split"
    :class="[`aside-${asideWidth}`, { 'i484-tone-invert': tone === 'invert' }]"
  >
    <div class="i484-keyline" aria-hidden="true" />

    <main class="i484-frame-body i484-index-grid">
      <aside class="i484-index-aside">
        <div v-if="number !== undefined" class="i484-index-num i484-mono">
          {{ String(number).padStart(2, '0') }}
        </div>
        <div v-if="kicker" class="i484-kicker">{{ kicker }}</div>
        <h2 v-if="title || $frontmatter?.title" class="i484-index-title">
          {{ title ?? $frontmatter?.title }}
        </h2>
        <p v-if="subtitle" class="i484-index-sub">{{ subtitle }}</p>
        <div v-if="$slots.aside" class="i484-index-aside-extra">
          <slot name="aside" />
        </div>
      </aside>

      <section
        class="i484-index-content"
        :class="[`align-${contentAlign}`, { 'i484-step-hidden': !contentVisible }]"
      >
        <span v-if="step" v-click="1" class="i484-step-anchor" aria-hidden="true" />
        <slot />
      </section>
    </main>

    <SlideFooter v-if="!hideFooter" :footer="footer" />
  </div>
</template>

<style scoped>
.i484-index-grid {
  display: grid;
  grid-template-columns: minmax(0, 30%) minmax(0, 70%);
  gap: 0;
  align-items: stretch;
}

.i484-index-split.aside-wide .i484-index-grid {
  grid-template-columns: minmax(0, 36%) minmax(0, 64%);
}

.i484-index-aside {
  display: flex;
  flex-direction: column;
  padding-right: 32px;
  min-width: 0;
  min-height: 0;
}

.i484-index-num {
  font-size: 64px;
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.04em;
  color: var(--slide-accent);
  margin-bottom: 14px;
}

.i484-index-title {
  font-size: 30px;
  line-height: 1.24;
  letter-spacing: -0.02em;
  margin: 0 0 12px 0;
}

.i484-index-sub {
  font-size: var(--slide-text-sm);
  color: var(--slide-fg-muted);
  line-height: 1.55;
  margin: 0;
}

.i484-index-aside-extra {
  margin-top: auto;
  padding-top: 16px;
  border-top: 1px solid var(--slide-border);
  font-size: var(--slide-text-xs);
  color: var(--slide-fg-muted);
}

.i484-index-content {
  border-left: 1px solid var(--slide-border-strong);
  padding-left: 34px;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  transition:
    opacity var(--slide-duration-base) var(--slide-ease-glide),
    transform var(--slide-duration-settle) var(--slide-ease-suton);
}

.i484-index-content.align-top {
  justify-content: flex-start;
}

.i484-index-content.i484-step-hidden {
  opacity: 0;
  transform: translateX(8px);
}

.i484-step-anchor {
  position: absolute;
  width: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
}
</style>
