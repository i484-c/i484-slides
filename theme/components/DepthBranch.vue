<script setup lang="ts">
withDefaults(defineProps<{
  sections: string[]
  sectionIndex: number
  depth?: number
  maxDepth?: number
}>(), {
  depth: 0,
  maxDepth: 2,
})
</script>

<template>
  <nav class="i484-depth-branch" aria-label="2D presentation map">
    <div class="i484-depth-cols">
      <div
        v-for="(sec, sIdx) in sections"
        :key="sec + sIdx"
        class="i484-depth-col"
      >
        <span
          class="i484-depth-dot"
          :class="{
            'is-current': sIdx === sectionIndex && depth === 0,
            'is-branch': sIdx === sectionIndex && depth > 0,
            'is-past': sIdx < sectionIndex,
          }"
          :title="sec"
        />
        <template v-if="sIdx === sectionIndex && maxDepth > 0">
          <span
            v-for="d in maxDepth"
            :key="d"
            class="i484-depth-dot is-sub"
            :class="{
              'is-current': d === depth,
              'is-past': d < depth,
            }"
          />
        </template>
      </div>
    </div>
    <span class="i484-depth-label i484-mono">
      {{ sections[sectionIndex] ?? '' }}<template v-if="depth > 0"> · Depth {{ depth }}</template>
    </span>
  </nav>
</template>

<style scoped>
.i484-depth-branch {
  position: absolute;
  top: 22px;
  right: 28px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 11px;
  border-radius: var(--slide-radius-sm);
  background: color-mix(in srgb, var(--slide-surface) 88%, transparent);
  border: 1px solid var(--slide-border);
  font-size: 12px;
  color: var(--slide-fg-muted);
  z-index: 10;
}

.i484-depth-cols {
  display: inline-flex;
  align-items: flex-start;
  gap: 6px;
}

.i484-depth-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.i484-depth-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--slide-border-strong);
}

.i484-depth-dot.is-sub {
  width: 5px;
  height: 5px;
}

.i484-depth-dot.is-past {
  background: color-mix(in srgb, var(--slide-accent) 45%, transparent);
}

.i484-depth-dot.is-branch {
  background: color-mix(in srgb, var(--slide-accent) 65%, transparent);
}

.i484-depth-dot.is-current {
  background: var(--slide-accent);
  box-shadow: 0 0 0 2px var(--slide-accent-soft);
}

.i484-depth-label {
  font-weight: 600;
  color: var(--slide-fg);
}
</style>
