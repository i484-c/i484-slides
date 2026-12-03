<script setup lang="ts">
withDefaults(defineProps<{
  tone?: 'default' | 'invert'
  padded?: boolean
}>(), {
  tone: 'default',
  padded: false,
})
</script>

<template>
  <div
    class="slidev-layout i484-blank"
    :class="{
      'i484-tone-invert': tone === 'invert',
      'is-padded': padded,
    }"
  >
    <slot />
  </div>
</template>

<style scoped>
.i484-blank {
  padding: 0;
}

.i484-blank.is-padded {
  padding: var(--slide-pad-y) var(--slide-pad-x);
}
</style>
