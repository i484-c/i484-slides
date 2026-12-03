<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  ratio?: '1-1' | '2-3' | '3-2' | '5-7' | '7-5'
  bleedSide?: 'left' | 'right'
  bleedTone?: 'invert' | 'subtle'
}>(), {
  ratio: '5-7',
  bleedSide: 'left',
  bleedTone: 'invert',
})

const ratioClass = computed(() => `ratio-${props.ratio}`)
</script>

<template>
  <div class="slidev-layout i484-split-bleed" :class="ratioClass">
    <section
      class="i484-bleed-pane"
      :class="[
        bleedSide === 'left' && bleedTone === 'invert' ? 'i484-tone-invert' : '',
        bleedSide === 'left' && bleedTone === 'subtle' ? 'is-subtle' : '',
      ]"
    >
      <slot />
    </section>
    <section
      class="i484-bleed-pane"
      :class="[
        bleedSide === 'right' && bleedTone === 'invert' ? 'i484-tone-invert' : '',
        bleedSide === 'right' && bleedTone === 'subtle' ? 'is-subtle' : '',
      ]"
    >
      <slot name="right" />
    </section>
  </div>
</template>

<style scoped>
.i484-split-bleed {
  padding: 0;
  display: grid;
  height: 100%;
  width: 100%;
}

.i484-split-bleed.ratio-1-1 {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
}

.i484-split-bleed.ratio-2-3 {
  grid-template-columns: minmax(0, 2fr) minmax(0, 3fr);
}

.i484-split-bleed.ratio-3-2 {
  grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
}

.i484-split-bleed.ratio-5-7 {
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
}

.i484-split-bleed.ratio-7-5 {
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
}

.i484-bleed-pane {
  padding: 56px 56px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  min-height: 0;
  position: relative;
  overflow: hidden;
}

.i484-bleed-pane.is-subtle {
  background: var(--slide-surface-subtle);
}
</style>
