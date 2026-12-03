<script setup lang="ts">
import { computed, ref, watch } from 'vue'

interface FontPreset {
  id: string
  name: string
  note: string
  display: string
  sans: string
  mono: string
}

const WEB_PRESETS: FontPreset[] = [
  {
    id: 'ibm-plex',
    name: 'IBM Plex（標準）',
    note: '精密・テック',
    display: '"IBM Plex Sans JP", "Hiragino Kaku Gothic ProN", sans-serif',
    sans: '"IBM Plex Sans JP", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  {
    id: 'shippori',
    name: 'しっぽり明朝 × Zen角ゴ',
    note: '建築・静謐',
    display: '"Shippori Mincho B1", "Hiragino Mincho ProN", serif',
    sans: '"Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  {
    id: 'instrument',
    name: 'Instrument Serif 混植',
    note: '欧文 × 和文',
    display: '"Instrument Serif", "Zen Kaku Gothic New", sans-serif',
    sans: '"Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"JetBrains Mono", ui-monospace, monospace',
  },
  {
    id: 'kaisei',
    name: '解星オプティ × Zen角ゴ',
    note: '軽やか明朝',
    display: '"Kaisei Opti", "Hiragino Mincho ProN", serif',
    sans: '"Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
  {
    id: 'biz-ud',
    name: 'BIZ UDPゴシック',
    note: '配布資料向け',
    display: '"BIZ UDPGothic", "Hiragino Kaku Gothic ProN", sans-serif',
    sans: '"BIZ UDPGothic", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
  },
]

const GOOGLE_FONT_CHOICES: Array<{ label: string; value: string; gf?: string }> = [
  { label: 'IBM Plex Sans JP（Web）', value: '"IBM Plex Sans JP", sans-serif', gf: 'IBM+Plex+Sans+JP:wght@400;500;600;700' },
  { label: 'Shippori Mincho B1（Web）', value: '"Shippori Mincho B1", serif', gf: 'Shippori+Mincho+B1:wght@600;700;800' },
  { label: 'Zen Old Mincho（Web）', value: '"Zen Old Mincho", serif', gf: 'Zen+Old+Mincho:wght@500;700;900' },
  { label: 'Kaisei Opti（Web）', value: '"Kaisei Opti", serif', gf: 'Kaisei+Opti:wght@500;700' },
  { label: 'Zen Kaku Gothic New（Web）', value: '"Zen Kaku Gothic New", sans-serif', gf: 'Zen+Kaku+Gothic+New:wght@400;500;700' },
  { label: 'BIZ UDPGothic（Web）', value: '"BIZ UDPGothic", sans-serif', gf: 'BIZ+UDPGothic:wght@400;700' },
  { label: 'Instrument Serif × Zen角ゴ（Web）', value: '"Instrument Serif", "Zen Kaku Gothic New", sans-serif', gf: 'Instrument+Serif:ital@0;1&family=Zen+Kaku+Gothic+New:wght@400;500;700' },
  { label: 'M PLUS 2（Web）', value: '"M PLUS 2", sans-serif', gf: 'M+PLUS+2:wght@400;500;700' },
  { label: 'ヒラギノ角ゴ（macOS）', value: '"Hiragino Kaku Gothic ProN", sans-serif' },
  { label: 'ヒラギノ明朝（macOS）', value: '"Hiragino Mincho ProN", serif' },
  { label: '游明朝（macOS）', value: '"YuMincho", "Yu Mincho", serif' },
  { label: '游ゴシック（macOS）', value: '"YuGothic", "Yu Gothic", sans-serif' },
]

const MONO_CHOICES: Array<{ label: string; value: string; gf?: string }> = [
  { label: 'IBM Plex Mono（Web）', value: '"IBM Plex Mono", monospace', gf: 'IBM+Plex+Mono:wght@400;600' },
  { label: 'JetBrains Mono（Web）', value: '"JetBrains Mono", monospace', gf: 'JetBrains+Mono:wght@400;600' },
  { label: 'SF Mono / システム等幅', value: 'ui-monospace, "SFMono-Regular", Menlo, monospace' },
]

const props = defineProps<{
  open: boolean
}>()

const activeTab = ref<'preset' | 'detail' | 'local'>('preset')
const displayFont = ref(WEB_PRESETS[0].display)
const sansFont = ref(WEB_PRESETS[0].sans)
const monoFont = ref(WEB_PRESETS[0].mono)
const paltEnabled = ref(true)
const textScale = ref(1)
const localFonts = ref<string[]>([])
const localSearch = ref('')
const canSave = ref(false)
const saving = ref(false)
const statusMsg = ref('')

const filteredLocalFonts = computed(() => {
  const q = localSearch.value.trim().toLowerCase()
  const list = localFonts.value
  if (!q) return list.slice(0, 60)
  return list.filter((f) => f.toLowerCase().includes(q)).slice(0, 60)
})

function buildGoogleFontsUrl(): string {
  const families = new Set<string>()
  for (const choice of [...GOOGLE_FONT_CHOICES, ...MONO_CHOICES]) {
    if (choice.gf && (displayFont.value === choice.value || sansFont.value === choice.value || monoFont.value === choice.value)) {
      families.add(choice.gf)
    }
  }
  if (families.size === 0) return ''
  return `https://fonts.googleapis.com/css2?${Array.from(families).map((f) => `family=${f}`).join('&')}&display=swap`
}

function applyLivePreview() {
  if (typeof document === 'undefined') return

  const gfUrl = buildGoogleFontsUrl()
  let linkEl = document.getElementById('i484-live-gf-link') as HTMLLinkElement | null
  if (gfUrl) {
    if (!linkEl) {
      linkEl = document.createElement('link')
      linkEl.id = 'i484-live-gf-link'
      linkEl.rel = 'stylesheet'
      document.head.appendChild(linkEl)
    }
    if (linkEl.href !== gfUrl) {
      linkEl.href = gfUrl
    }
  }

  let styleEl = document.getElementById('i484-live-font-style') as HTMLStyleElement | null
  if (!styleEl) {
    styleEl = document.createElement('style')
    styleEl.id = 'i484-live-font-style'
    document.head.appendChild(styleEl)
  }

  styleEl.textContent = `
    :root {
      --slide-font-display: ${displayFont.value} !important;
      --slide-font-sans: ${sansFont.value} !important;
      --slide-font-mono: ${monoFont.value} !important;
      --slide-text-base: ${Math.round(22 * textScale.value)}px !important;
    }
    .slidev-layout {
      font-feature-settings: ${paltEnabled.value ? '"palt" 1' : 'normal'} !important;
    }
  `
}

function applyPreset(preset: FontPreset) {
  displayFont.value = preset.display
  sansFont.value = preset.sans
  monoFont.value = preset.mono
  statusMsg.value = `適用中：${preset.name}`
}

function selectLocalFont(target: 'display' | 'sans', fontName: string) {
  const family = `"${fontName}", "Hiragino Kaku Gothic ProN", sans-serif`
  if (target === 'display') displayFont.value = family
  else sansFont.value = family
  statusMsg.value = `${target === 'display' ? '見出し' : '本文'}：${fontName}`
}

function resetPreview() {
  const styleEl = document.getElementById('i484-live-font-style')
  if (styleEl) styleEl.remove()
  textScale.value = 1
  paltEnabled.value = true
  statusMsg.value = '元に戻しました'
}

async function saveToDeck() {
  if (!canSave.value || saving.value) return
  saving.value = true
  statusMsg.value = '保存中...'
  try {
    const res = await fetch('/__i484/fonts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        display: displayFont.value,
        sans: sansFont.value,
        mono: monoFont.value,
        googleFontsUrl: buildGoogleFontsUrl(),
        palt: paltEnabled.value,
        scale: textScale.value,
      }),
    })
    const data = await res.json()
    if (res.ok && data.ok) {
      statusMsg.value = 'style.css へ保存しました'
    } else {
      statusMsg.value = `保存失敗: ${data.error ?? res.status}`
    }
  } catch (err) {
    statusMsg.value = `保存エラー: ${String(err)}`
  } finally {
    saving.value = false
  }
}

watch([displayFont, sansFont, monoFont, paltEnabled, textScale], () => {
  if (props.open) applyLivePreview()
})

watch(() => props.open, async (isOpen) => {
  if (!isOpen) return
  if (localFonts.value.length === 0) {
    try {
      const res = await fetch('/__i484/fonts')
      if (res.ok) {
        const data = await res.json()
        if (data.ok) {
          canSave.value = true
          localFonts.value = Array.isArray(data.localFonts) ? data.localFonts : []
        }
      }
    } catch {
      canSave.value = false
    }
  }
}, { immediate: true })
</script>

<template>
  <!-- Matches Slidev native Settings.vue popover styling (bg-main / text-main / border-main) -->
  <div class="i484-font-popover text-sm select-none flex flex-col gap-2 px-4 py-1">
    <!-- Native-style segmented tabs -->
    <div class="i484-seg">
      <button type="button" :class="{ 'is-on': activeTab === 'preset' }" @click="activeTab = 'preset'">組み合わせ</button>
      <button type="button" :class="{ 'is-on': activeTab === 'detail' }" @click="activeTab = 'detail'">個別・組版</button>
      <button type="button" :class="{ 'is-on': activeTab === 'local' }" @click="activeTab = 'local'">ローカル ({{ localFonts.length }})</button>
    </div>

    <!-- Tab 1: Presets -->
    <div v-if="activeTab === 'preset'" class="flex flex-col gap-1">
      <button
        v-for="p in WEB_PRESETS"
        :key="p.id"
        type="button"
        class="i484-row-btn"
        @click="applyPreset(p)"
      >
        <span class="font-medium">{{ p.name }}</span>
        <span class="opacity-60 text-xs">{{ p.note }}</span>
      </button>
    </div>

    <!-- Tab 2: Individual + Japanese typography -->
    <div v-if="activeTab === 'detail'" class="flex flex-col gap-2">
      <div class="i484-form-row">
        <span class="opacity-75 text-xs">見出し</span>
        <select v-model="displayFont" class="i484-native-select">
          <option v-for="c in GOOGLE_FONT_CHOICES" :key="'d'+c.label" :value="c.value">{{ c.label }}</option>
        </select>
      </div>
      <div class="i484-form-row">
        <span class="opacity-75 text-xs">本文</span>
        <select v-model="sansFont" class="i484-native-select">
          <option v-for="c in GOOGLE_FONT_CHOICES" :key="'s'+c.label" :value="c.value">{{ c.label }}</option>
        </select>
      </div>
      <div class="i484-form-row">
        <span class="opacity-75 text-xs">等幅</span>
        <select v-model="monoFont" class="i484-native-select">
          <option v-for="c in MONO_CHOICES" :key="'m'+c.label" :value="c.value">{{ c.label }}</option>
        </select>
      </div>
      <div class="h-1px opacity-10 bg-current w-full my-0.5" />
      <label class="flex items-center justify-between text-xs cursor-pointer">
        <span class="opacity-75">約物詰め（palt）</span>
        <input v-model="paltEnabled" type="checkbox" />
      </label>
      <div class="flex items-center justify-between gap-2 text-xs">
        <span class="opacity-75">本文倍率 ({{ Math.round(textScale * 100) }}%)</span>
        <input v-model.number="textScale" type="range" min="0.85" max="1.2" step="0.05" class="w-32" />
      </div>
    </div>

    <!-- Tab 3: Local macOS fonts -->
    <div v-if="activeTab === 'local'" class="flex flex-col gap-1.5">
      <input
        v-model="localSearch"
        type="text"
        class="i484-native-input"
        placeholder="書体名で検索..."
      />
      <div class="i484-local-scroll">
        <div v-if="filteredLocalFonts.length === 0" class="text-xs opacity-60 py-2 text-center">
          該当するローカル書体がありません
        </div>
        <div v-for="font in filteredLocalFonts" :key="font" class="i484-local-item">
          <span class="truncate text-xs" :style="{ fontFamily: `'${font}', sans-serif` }">{{ font }}</span>
          <span class="flex gap-1 shrink-0">
            <button type="button" class="i484-mini-btn" @click="selectLocalFont('display', font)">見出し</button>
            <button type="button" class="i484-mini-btn" @click="selectLocalFont('sans', font)">本文</button>
          </span>
        </div>
      </div>
    </div>

    <div class="h-1px opacity-10 bg-current w-full my-0.5" />

    <div v-if="statusMsg" class="text-xs opacity-70">{{ statusMsg }}</div>

    <div class="flex items-center justify-between gap-2 pt-0.5">
      <button type="button" class="i484-foot-btn" @click="resetPreview">リセット</button>
      <button
        type="button"
        class="i484-foot-btn is-primary"
        :disabled="!canSave || saving"
        @click="saveToDeck"
      >
        {{ canSave ? 'style.css に保存' : 'dev 時のみ保存可' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.i484-font-popover {
  width: 320px;
  font-family: "Hiragino Kaku Gothic ProN", "IBM Plex Sans JP", sans-serif;
}

.i484-seg {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
  padding: 2px;
  border-radius: 5px;
  background: rgba(128, 128, 128, 0.12);
}

.i484-seg button {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 11.5px;
  padding: 4px 6px;
  border-radius: 4px;
  cursor: pointer;
  opacity: 0.72;
}

.i484-seg button.is-on {
  background: rgba(128, 128, 128, 0.22);
  font-weight: 600;
  opacity: 1;
}

.i484-row-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  text-align: left;
  background: transparent;
  color: inherit;
  border: none;
  padding: 6px 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12.5px;
}

.i484-row-btn:hover {
  background: rgba(128, 128, 128, 0.14);
}

.i484-form-row {
  display: grid;
  grid-template-columns: 44px 1fr;
  align-items: center;
  gap: 8px;
}

.i484-native-select,
.i484-native-input {
  width: 100%;
  background: rgba(128, 128, 128, 0.1);
  color: inherit;
  border: 1px solid rgba(128, 128, 128, 0.24);
  border-radius: 4px;
  padding: 4px 7px;
  font-size: 12px;
}

.i484-local-scroll {
  max-height: 168px;
  overflow-y: auto;
  border: 1px solid rgba(128, 128, 128, 0.2);
  border-radius: 4px;
  padding: 2px;
}

.i484-local-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 4px 6px;
  border-radius: 3px;
}

.i484-local-item:hover {
  background: rgba(128, 128, 128, 0.1);
}

.i484-mini-btn {
  border: 1px solid rgba(128, 128, 128, 0.28);
  background: transparent;
  color: inherit;
  font-size: 10.5px;
  padding: 1px 6px;
  border-radius: 3px;
  cursor: pointer;
}

.i484-mini-btn:hover {
  background: rgba(128, 128, 128, 0.16);
}

.i484-foot-btn {
  border: 1px solid rgba(128, 128, 128, 0.28);
  background: transparent;
  color: inherit;
  font-size: 12px;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
}

.i484-foot-btn:hover {
  background: rgba(128, 128, 128, 0.14);
}

.i484-foot-btn.is-primary {
  background: currentColor;
  border-color: transparent;
  font-weight: 600;
}

.i484-foot-btn.is-primary {
  background: #141413;
  color: #f5f5f5;
}

:global(html.dark) .i484-foot-btn.is-primary {
  background: #f2f1ec;
  color: #141413;
}

.i484-foot-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
