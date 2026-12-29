<script setup lang="ts">
withDefaults(defineProps<{
  avatar?: 'a' | 'b' | 'c' | 'd' | 'e' | 'f'
  who?: string
  tag?: string
  quote: string
  side?: 'left' | 'right'
  accent?: boolean
}>(), {
  avatar: 'a',
  side: 'left',
  accent: false,
})
</script>

<template>
  <div class="i484-voice" :class="[`is-${side}`, { 'is-accent': accent }]">
    <div class="i484-voice-avatar" aria-hidden="true">
      <!-- Geometric matte i484 SVG avatars (flat planes, 1.5px ink lines, no gradients) -->
      <svg viewBox="0 0 48 48" width="44" height="44">
        <rect x="1" y="1" width="46" height="46" rx="4" :fill="accent ? 'var(--slide-accent-soft)' : 'var(--slide-surface-subtle)'" stroke="var(--slide-border-strong)" stroke-width="1.5" />
        <!-- Variant A: bob hair + round eyes -->
        <template v-if="avatar === 'a'">
          <path d="M 11 46 C 11 36 16 32 24 32 C 32 32 37 36 37 46" :fill="accent ? 'var(--slide-accent)' : 'var(--slide-fg)'" />
          <path d="M 14 22 C 14 13 18 10 24 10 C 30 10 34 13 34 22 L 35 29 L 13 29 Z" fill="var(--slide-fg)" />
          <rect x="17" y="16" width="14" height="14" rx="5" fill="#ffffff" stroke="var(--slide-fg)" stroke-width="1.5" />
          <circle cx="21" cy="22" r="1.4" fill="var(--slide-fg)" />
          <circle cx="27" cy="22" r="1.4" fill="var(--slide-fg)" />
          <path d="M 22 26 Q 24 27.6 26 26" fill="none" stroke="var(--slide-fg)" stroke-width="1.4" stroke-linecap="round" />
        </template>
        <!-- Variant B: glasses + short hair -->
        <template v-else-if="avatar === 'b'">
          <path d="M 11 46 C 11 36 16 32 24 32 C 32 32 37 36 37 46" fill="var(--slide-fg)" />
          <rect x="17" y="14" width="14" height="16" rx="5" fill="#ffffff" stroke="var(--slide-fg)" stroke-width="1.5" />
          <path d="M 16 18 C 16 12 20 10 24 10 C 29 10 32 13 32 18 L 30 16 L 18 16 Z" fill="var(--slide-fg)" />
          <rect x="18.5" y="20" width="4.5" height="3.5" rx="1" fill="none" :stroke="accent ? 'var(--slide-accent)' : 'var(--slide-fg)'" stroke-width="1.4" />
          <rect x="25" y="20" width="4.5" height="3.5" rx="1" fill="none" :stroke="accent ? 'var(--slide-accent)' : 'var(--slide-fg)'" stroke-width="1.4" />
          <line x1="23" y1="21.8" x2="25" y2="21.8" :stroke="accent ? 'var(--slide-accent)' : 'var(--slide-fg)'" stroke-width="1.2" />
          <line x1="22" y1="26.5" x2="26" y2="26.5" stroke="var(--slide-fg)" stroke-width="1.4" stroke-linecap="round" />
        </template>
        <!-- Variant C: cap / beret + smile -->
        <template v-else-if="avatar === 'c'">
          <path d="M 11 46 C 11 36 16 32 24 32 C 32 32 37 36 37 46" :fill="accent ? 'var(--slide-accent)' : '#595959'" />
          <rect x="17" y="16" width="14" height="14" rx="6" fill="#ffffff" stroke="var(--slide-fg)" stroke-width="1.5" />
          <path d="M 13 17 C 14 11 20 9 27 10 C 33 11 35 14 34 17 Z" :fill="accent ? 'var(--slide-accent)' : 'var(--slide-fg)'" />
          <circle cx="21.2" cy="22" r="1.4" fill="var(--slide-fg)" />
          <circle cx="26.8" cy="22" r="1.4" fill="var(--slide-fg)" />
          <path d="M 21.5 25.8 Q 24 28 26.5 25.8" fill="none" stroke="var(--slide-fg)" stroke-width="1.4" stroke-linecap="round" />
        </template>
        <!-- Variant D: bun hair + surprised/neutral -->
        <template v-else-if="avatar === 'd'">
          <circle cx="24" cy="9.5" r="4" fill="var(--slide-fg)" />
          <path d="M 11 46 C 11 36 16 32 24 32 C 32 32 37 36 37 46" fill="var(--slide-fg)" />
          <rect x="17" y="14" width="14" height="16" rx="6" fill="#ffffff" stroke="var(--slide-fg)" stroke-width="1.5" />
          <path d="M 17 18 C 19 14 29 14 31 18 L 31 15 C 29 12 19 12 17 15 Z" fill="var(--slide-fg)" />
          <circle cx="21.2" cy="21.5" r="1.4" fill="var(--slide-fg)" />
          <circle cx="26.8" cy="21.5" r="1.4" fill="var(--slide-fg)" />
          <circle cx="24" cy="26" r="1.6" fill="none" stroke="var(--slide-fg)" stroke-width="1.3" />
        </template>
        <!-- Variant E: turtleneck + parted hair -->
        <template v-else-if="avatar === 'e'">
          <path d="M 11 46 C 11 36 16 32 24 32 C 32 32 37 36 37 46" fill="#595959" />
          <rect x="20" y="30" width="8" height="5" fill="var(--slide-fg)" />
          <rect x="17" y="15" width="14" height="15" rx="5" fill="#ffffff" stroke="var(--slide-fg)" stroke-width="1.5" />
          <path d="M 16 19 C 16 12 21 10 26 10 C 30 10 32 13 32 18 L 28 16 L 23 18 L 16 19 Z" fill="var(--slide-fg)" />
          <circle cx="21" cy="22.2" r="1.4" fill="var(--slide-fg)" />
          <circle cx="27" cy="22.2" r="1.4" fill="var(--slide-fg)" />
          <path d="M 22 26.2 L 26 26.2" stroke="var(--slide-fg)" stroke-width="1.4" stroke-linecap="round" />
        </template>
        <!-- Variant F: wavy bob + accent collar -->
        <template v-else>
          <path d="M 11 46 C 11 36 16 32 24 32 C 32 32 37 36 37 46" :fill="accent ? 'var(--slide-accent)' : 'var(--slide-fg)'" />
          <path d="M 13 26 C 12 13 18 9 24 9 C 30 9 36 13 35 26 Z" fill="var(--slide-fg)" />
          <rect x="17" y="15" width="14" height="15" rx="6" fill="#ffffff" stroke="var(--slide-fg)" stroke-width="1.5" />
          <circle cx="21.2" cy="22" r="1.4" fill="var(--slide-fg)" />
          <circle cx="26.8" cy="22" r="1.4" fill="var(--slide-fg)" />
          <path d="M 21.8 25.8 Q 24 27.5 26.2 25.8" fill="none" stroke="var(--slide-fg)" stroke-width="1.4" stroke-linecap="round" />
        </template>
      </svg>
    </div>

    <div class="i484-voice-bubble">
      <p class="i484-voice-quote">{{ quote }}</p>
      <div v-if="who || tag" class="i484-voice-meta">
        <span v-if="who" class="i484-voice-who">{{ who }}</span>
        <span v-if="tag" class="i484-voice-tag i484-mono">{{ tag }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.i484-voice {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-width: 0;
}

.i484-voice.is-right {
  flex-direction: row-reverse;
}

.i484-voice-avatar {
  flex-shrink: 0;
  line-height: 0;
}

.i484-voice-bubble {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  padding: 12px 16px;
  background: var(--slide-surface);
  border: 1px solid var(--slide-border-strong);
  border-radius: 4px;
}

.i484-voice.is-accent .i484-voice-bubble {
  background: var(--slide-accent-soft);
  border-color: var(--slide-accent);
}

/* Crisp geometric speech-bubble tail */
.i484-voice-bubble::before,
.i484-voice-bubble::after {
  content: "";
  position: absolute;
  top: 15px;
  width: 0;
  height: 0;
  border-style: solid;
}

.i484-voice.is-left .i484-voice-bubble::before {
  left: -7px;
  border-width: 5px 7px 5px 0;
  border-color: transparent var(--slide-border-strong) transparent transparent;
}

.i484-voice.is-left .i484-voice-bubble::after {
  left: -5px;
  border-width: 4px 6px 4px 0;
  border-color: transparent var(--slide-surface) transparent transparent;
}

.i484-voice.is-left.is-accent .i484-voice-bubble::before {
  border-color: transparent var(--slide-accent) transparent transparent;
}

.i484-voice.is-left.is-accent .i484-voice-bubble::after {
  border-color: transparent var(--slide-accent-soft) transparent transparent;
}

.i484-voice.is-right .i484-voice-bubble::before {
  right: -7px;
  border-width: 5px 0 5px 7px;
  border-color: transparent transparent transparent var(--slide-border-strong);
}

.i484-voice.is-right .i484-voice-bubble::after {
  right: -5px;
  border-width: 4px 0 4px 6px;
  border-color: transparent transparent transparent var(--slide-surface);
}

.i484-voice.is-right.is-accent .i484-voice-bubble::before {
  border-color: transparent transparent transparent var(--slide-accent);
}

.i484-voice.is-right.is-accent .i484-voice-bubble::after {
  border-color: transparent transparent transparent var(--slide-accent-soft);
}

.i484-voice-quote {
  margin: 0;
  font-size: var(--slide-text-sm);
  line-height: 1.48;
  color: var(--slide-fg);
  font-weight: 600;
}

.i484-voice-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-top: 6px;
  font-size: 12px;
  color: var(--slide-fg-muted);
}

.i484-voice-tag {
  padding: 1px 6px;
  border: 1px solid var(--slide-border-strong);
  border-radius: var(--slide-radius);
  background: var(--slide-surface);
  color: var(--slide-fg);
  font-weight: 700;
}

.i484-voice.is-accent .i484-voice-tag {
  background: var(--slide-accent);
  border-color: var(--slide-accent);
  color: var(--slide-accent-contrast);
}
</style>
