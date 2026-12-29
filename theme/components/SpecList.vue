<script setup lang="ts">
export interface SpecItem {
  label: string
  value: string
  note?: string
  accent?: boolean
}

withDefaults(defineProps<{
  items: SpecItem[]
  dense?: boolean
}>(), {
  dense: false,
})
</script>

<template>
  <dl class="i484-spec-list" :class="{ 'is-dense': dense }">
    <div
      v-for="(item, idx) in items"
      :key="idx"
      class="i484-spec-row"
      :class="{ 'is-accent': item.accent }"
    >
      <dt class="i484-spec-label">{{ item.label }}</dt>
      <dd class="i484-spec-value">
        <span class="i484-spec-main">{{ item.value }}</span>
        <span v-if="item.note" class="i484-spec-note">{{ item.note }}</span>
      </dd>
    </div>
  </dl>
</template>

<style scoped>
.i484-spec-list {
  margin: 0;
  border-top: 2px solid var(--slide-fg);
  border-bottom: 1px solid var(--slide-fg);
  width: 100%;
}

.i484-spec-row {
  display: grid;
  grid-template-columns: minmax(140px, 30%) minmax(0, 1fr);
  gap: 16px;
  padding: 15px 14px;
  border-bottom: 1px solid var(--slide-border);
  align-items: baseline;
}

.i484-spec-list.is-dense .i484-spec-row {
  padding: 8px 10px;
}

.i484-spec-row:last-child {
  border-bottom: none;
}

.i484-spec-row.is-accent {
  background: var(--slide-accent-soft);
}

.i484-spec-label {
  font-size: var(--slide-text-xs);
  font-weight: 700;
  color: var(--slide-fg-muted);
  margin: 0;
}

.i484-spec-value {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
}

.i484-spec-main {
  font-size: 18px;
  font-weight: 700;
  color: var(--slide-fg);
  font-variant-numeric: var(--slide-font-variant-numeric, tabular-nums);
}

.i484-spec-row.is-accent .i484-spec-main {
  color: var(--slide-accent);
}

.i484-spec-note {
  font-family: var(--slide-font-mono);
  font-variant-numeric: var(--slide-font-variant-numeric, tabular-nums);
  font-size: var(--slide-text-xs);
  color: var(--slide-fg-muted);
}
</style>
