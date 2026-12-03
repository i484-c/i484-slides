<script setup lang="ts">
import { computed, ref, watch } from 'vue'

interface FontOption {
  id: string
  label: string
  value: string
  weights: number[]
  gf?: string
  source: 'Web' | 'macOS'
}

interface FontPreset {
  id: string
  name: string
  note: string
  display: string
  sans: string
  mono: string
  displayWeight: number
  sansWeight: number
}

interface LocalFontGroup {
  family: string
  variants: Array<{ label: string; rawName: string; weight: number }>
}

const WEB_PRESETS: FontPreset[] = [
  {
    id: 'ibm-plex',
    name: 'IBM Plex（標準）',
    note: '精密・テック',
    display: '"IBM Plex Sans JP", "Hiragino Kaku Gothic ProN", sans-serif',
    sans: '"IBM Plex Sans JP", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
    displayWeight: 700,
    sansWeight: 400,
  },
  {
    id: 'shippori',
    name: 'しっぽり明朝 × Zen角ゴ',
    note: '建築・静謐',
    display: '"Shippori Mincho B1", "Hiragino Mincho ProN", serif',
    sans: '"Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
    displayWeight: 700,
    sansWeight: 400,
  },
  {
    id: 'instrument',
    name: 'Instrument Serif 混植',
    note: '欧文 × 和文',
    display: '"Instrument Serif", "Zen Kaku Gothic New", sans-serif',
    sans: '"Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"JetBrains Mono", ui-monospace, monospace',
    displayWeight: 700,
    sansWeight: 400,
  },
  {
    id: 'kaisei',
    name: '解星オプティ × Zen角ゴ',
    note: '軽やか明朝',
    display: '"Kaisei Opti", "Hiragino Mincho ProN", serif',
    sans: '"Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
    displayWeight: 700,
    sansWeight: 400,
  },
  {
    id: 'biz-ud',
    name: 'BIZ UDPゴシック',
    note: '配布資料向け',
    display: '"BIZ UDPGothic", "Hiragino Kaku Gothic ProN", sans-serif',
    sans: '"BIZ UDPGothic", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
    displayWeight: 700,
    sansWeight: 400,
  },
]

const FONT_OPTIONS: FontOption[] = [
  { id: 'ibm', label: 'IBM Plex Sans JP', value: '"IBM Plex Sans JP", sans-serif', weights: [400, 500, 600, 700], gf: 'IBM+Plex+Sans+JP:wght@400;500;600;700', source: 'Web' },
  { id: 'shippori', label: 'Shippori Mincho B1', value: '"Shippori Mincho B1", serif', weights: [500, 600, 700, 800], gf: 'Shippori+Mincho+B1:wght@500;600;700;800', source: 'Web' },
  { id: 'zen-mincho', label: 'Zen Old Mincho', value: '"Zen Old Mincho", serif', weights: [400, 500, 700, 900], gf: 'Zen+Old+Mincho:wght@400;500;700;900', source: 'Web' },
  { id: 'kaisei', label: 'Kaisei Opti', value: '"Kaisei Opti", serif', weights: [400, 500, 700], gf: 'Kaisei+Opti:wght@400;500;700', source: 'Web' },
  { id: 'zen-kaku', label: 'Zen Kaku Gothic New', value: '"Zen Kaku Gothic New", sans-serif', weights: [400, 500, 700, 900], gf: 'Zen+Kaku+Gothic+New:wght@400;500;700;900', source: 'Web' },
  { id: 'biz-ud', label: 'BIZ UDPGothic', value: '"BIZ UDPGothic", sans-serif', weights: [400, 700], gf: 'BIZ+UDPGothic:wght@400;700', source: 'Web' },
  { id: 'instrument', label: 'Instrument Serif × Zen角ゴ', value: '"Instrument Serif", "Zen Kaku Gothic New", sans-serif', weights: [400, 500, 700], gf: 'Instrument+Serif:ital@0;1&family=Zen+Kaku+Gothic+New:wght@400;500;700', source: 'Web' },
  { id: 'mplus2', label: 'M PLUS 2', value: '"M PLUS 2", sans-serif', weights: [400, 500, 700, 800], gf: 'M+PLUS+2:wght@400;500;700;800', source: 'Web' },
  { id: 'hira-kaku', label: 'ヒラギノ角ゴ ProN', value: '"Hiragino Kaku Gothic ProN", sans-serif', weights: [300, 600], source: 'macOS' },
  { id: 'hira-min', label: 'ヒラギノ明朝 ProN', value: '"Hiragino Mincho ProN", serif', weights: [300, 600], source: 'macOS' },
  { id: 'yu-min', label: '游明朝', value: '"YuMincho", "Yu Mincho", serif', weights: [400, 600, 700], source: 'macOS' },
  { id: 'yu-goth', label: '游ゴシック', value: '"YuGothic", "Yu Gothic", sans-serif', weights: [400, 500, 700], source: 'macOS' },
]

const MONO_OPTIONS: FontOption[] = [
  { id: 'ibm-mono', label: 'IBM Plex Mono', value: '"IBM Plex Mono", monospace', weights: [400, 600], gf: 'IBM+Plex+Mono:wght@400;600', source: 'Web' },
  { id: 'jb-mono', label: 'JetBrains Mono', value: '"JetBrains Mono", monospace', weights: [400, 600, 700], gf: 'JetBrains+Mono:wght@400;600;700', source: 'Web' },
  { id: 'sf-mono', label: 'SF Mono / システム等幅', value: 'ui-monospace, "SFMono-Regular", Menlo, monospace', weights: [400, 600], source: 'macOS' },
]

const WEIGHT_NAMES: Array<[RegExp, string, number]> = [
  [/[-_\s]?(ExtraLight|UltraLight|Thin|W1|W2)\b/i, 'Thin', 200],
  [/[-_\s]?(Light|W3)\b/i, 'Light', 300],
  [/[-_\s]?(Book|Normal|Regular|W4)\b/i, 'Regular', 400],
  [/[-_\s]?(Medium|W5)\b/i, 'Medium', 500],
  [/[-_\s]?(SemiBold|DemiBold|W6)\b/i, 'SemiBold', 600],
  [/[-_\s]?(ExtraBold|UltraBold|Heavy|W8)\b/i, 'ExtraBold', 800],
  [/[-_\s]?(Black|W9)\b/i, 'Black', 900],
  [/[-_\s]?(Bold|W7)\b/i, 'Bold', 700],
]

const props = defineProps<{
  open: boolean
}>()

const activeTab = ref<'preset' | 'detail' | 'local'>('preset')
const openPicker = ref<'display' | 'sans' | 'mono' | null>(null)
const displayFont = ref(WEB_PRESETS[0].display)
const sansFont = ref(WEB_PRESETS[0].sans)
const monoFont = ref(WEB_PRESETS[0].mono)
const displayWeight = ref(700)
const sansWeight = ref(400)
const paltEnabled = ref(true)
const headingScale = ref(1)
const bodyScale = ref(1)
const monoScale = ref(1)
const localFonts = ref<string[]>([])
const localSearch = ref('')
const canSave = ref(false)
const saving = ref(false)
const statusMsg = ref('')

function normalizePrimaryFont(stack: string): string {
  return stack.split(',')[0].replace(/["']/g, '').trim().toLowerCase()
}

const displayOption = computed(() =>
  FONT_OPTIONS.find((f) => normalizePrimaryFont(f.value) === normalizePrimaryFont(displayFont.value)),
)
const sansOption = computed(() =>
  FONT_OPTIONS.find((f) => normalizePrimaryFont(f.value) === normalizePrimaryFont(sansFont.value)),
)
const monoOption = computed(() =>
  MONO_OPTIONS.find((f) => normalizePrimaryFont(f.value) === normalizePrimaryFont(monoFont.value)),
)

const displayLabel = computed(() => displayOption.value?.label ?? displayFont.value.split(',')[0].replace(/["']/g, ''))
const sansLabel = computed(() => sansOption.value?.label ?? sansFont.value.split(',')[0].replace(/["']/g, ''))
const monoLabel = computed(() => monoOption.value?.label ?? monoFont.value.split(',')[0].replace(/["']/g, ''))

// Group local fonts that share a base family but differ in weight (e.g. GlowSansJ-Normal-Thin / Bold)
const groupedLocalFonts = computed<LocalFontGroup[]>(() => {
  const q = localSearch.value.trim().toLowerCase()
  const map = new Map<string, LocalFontGroup>()

  for (const rawName of localFonts.value) {
    if (q && !rawName.toLowerCase().includes(q)) continue

    let base = rawName
    let variantLabel = 'Regular'
    let weight = 400

    for (const [regex, wLabel, wNum] of WEIGHT_NAMES) {
      if (regex.test(base)) {
        variantLabel = wLabel
        weight = wNum
        base = base.replace(regex, '').replace(/[-_\s]+$/g, '').replace(/[-_]+/g, ' ').trim()
        break
      }
    }
    if (!base) base = rawName

    const existing = map.get(base)
    if (existing) {
      if (!existing.variants.some((v) => v.rawName === rawName)) {
        existing.variants.push({ label: variantLabel, rawName, weight })
      }
    } else {
      map.set(base, {
        family: base,
        variants: [{ label: variantLabel, rawName, weight }],
      })
    }
  }

  return Array.from(map.values())
    .map((g) => ({
      ...g,
      variants: g.variants.sort((a, b) => a.weight - b.weight),
    }))
    .slice(0, 40)
})

function ensurePreviewFontsLoaded() {
  if (typeof document === 'undefined') return
  if (document.getElementById('i484-picker-preview-gf')) return
  const families = Array.from(new Set([...FONT_OPTIONS, ...MONO_OPTIONS].map((o) => o.gf).filter(Boolean)))
  if (families.length === 0) return
  const link = document.createElement('link')
  link.id = 'i484-picker-preview-gf'
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&')}&display=swap`
  document.head.appendChild(link)
}

function buildGoogleFontsUrl(): string {
  const families = new Set<string>()
  for (const choice of [...FONT_OPTIONS, ...MONO_OPTIONS]) {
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

  const scaleRules: string[] = []
  if (headingScale.value !== 1) {
    scaleRules.push(`.slidev-layout h1, .slidev-layout h2, .slidev-layout h3, .slidev-layout h4 { zoom: ${headingScale.value}; }`)
  }
  if (bodyScale.value !== 1) {
    scaleRules.push(`.slidev-layout p, .slidev-layout li, .slidev-layout td { zoom: ${bodyScale.value}; }`)
  }
  if (monoScale.value !== 1) {
    scaleRules.push(`.slidev-layout pre, .slidev-layout :not(pre) > code, .slidev-layout .i484-mono, .slidev-layout .i484-frame-footer { zoom: ${monoScale.value}; }`)
  }

  styleEl.textContent = `
    :root {
      --slide-font-display: ${displayFont.value} !important;
      --slide-font-sans: ${sansFont.value} !important;
      --slide-font-mono: ${monoFont.value} !important;
      --slide-weight-display: ${displayWeight.value} !important;
      --slide-weight-sans: ${sansWeight.value} !important;
      --slide-text-h1: ${Math.round(48 * headingScale.value)}px !important;
      --slide-text-h2: ${Math.round(34 * headingScale.value)}px !important;
      --slide-text-h3: ${Math.round(25 * headingScale.value)}px !important;
      --slide-text-base: ${Math.round(22 * bodyScale.value)}px !important;
      --slide-text-sm: ${Math.round(17 * bodyScale.value)}px !important;
      --slide-text-xs: ${Math.round(14 * monoScale.value)}px !important;
    }
    .slidev-layout {
      font-weight: var(--slide-weight-sans) !important;
      font-feature-settings: ${paltEnabled.value ? '"palt" 1' : 'normal'} !important;
    }
    .slidev-layout h1,
    .slidev-layout h2,
    .slidev-layout h3,
    .slidev-layout h4 {
      font-weight: var(--slide-weight-display) !important;
    }
    ${scaleRules.join('\n')}
  `
}

function pickFont(target: 'display' | 'sans' | 'mono', opt: FontOption) {
  if (target === 'display') {
    displayFont.value = opt.value
    if (!opt.weights.includes(displayWeight.value)) {
      displayWeight.value = opt.weights[opt.weights.length - 1] ?? 700
    }
  } else if (target === 'sans') {
    sansFont.value = opt.value
    if (!opt.weights.includes(sansWeight.value)) {
      sansWeight.value = opt.weights[0] ?? 400
    }
  } else {
    monoFont.value = opt.value
  }
  openPicker.value = null
}

function applyPreset(preset: FontPreset) {
  displayFont.value = preset.display
  sansFont.value = preset.sans
  monoFont.value = preset.mono
  displayWeight.value = preset.displayWeight
  sansWeight.value = preset.sansWeight
  statusMsg.value = `適用中：${preset.name}`
}

function selectLocalVariant(target: 'display' | 'sans', rawName: string, weight: number) {
  const family = `"${rawName}", "Hiragino Kaku Gothic ProN", sans-serif`
  if (target === 'display') {
    displayFont.value = family
    displayWeight.value = weight
  } else {
    sansFont.value = family
    sansWeight.value = weight
  }
  statusMsg.value = `${target === 'display' ? '見出し' : '本文'}：${rawName}`
}

function resetPreview() {
  const styleEl = document.getElementById('i484-live-font-style')
  if (styleEl) styleEl.remove()
  headingScale.value = 1
  bodyScale.value = 1
  monoScale.value = 1
  displayWeight.value = 700
  sansWeight.value = 400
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
        displayWeight: displayWeight.value,
        sansWeight: sansWeight.value,
        googleFontsUrl: buildGoogleFontsUrl(),
        palt: paltEnabled.value,
        headingScale: headingScale.value,
        bodyScale: bodyScale.value,
        monoScale: monoScale.value,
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

watch([displayFont, sansFont, monoFont, displayWeight, sansWeight, paltEnabled, headingScale, bodyScale, monoScale], () => {
  if (props.open) applyLivePreview()
})

watch(() => props.open, async (isOpen) => {
  if (!isOpen) {
    openPicker.value = null
    return
  }
  ensurePreviewFontsLoaded()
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
  <div class="i484-font-popover text-sm select-none flex flex-col gap-2 px-4 py-1">
    <div class="i484-seg">
      <button type="button" :class="{ 'is-on': activeTab === 'preset' }" @click="activeTab = 'preset'">組み合わせ</button>
      <button type="button" :class="{ 'is-on': activeTab === 'detail' }" @click="activeTab = 'detail'">個別・組版</button>
      <button type="button" :class="{ 'is-on': activeTab === 'local' }" @click="activeTab = 'local'">ローカル ({{ groupedLocalFonts.length }})</button>
    </div>

    <!-- Tab 1: Presets (rendered in their real display fonts) -->
    <div v-if="activeTab === 'preset'" class="flex flex-col gap-1">
      <button
        v-for="p in WEB_PRESETS"
        :key="p.id"
        type="button"
        class="i484-row-btn"
        @click="applyPreset(p)"
      >
        <span :style="{ fontFamily: p.display, fontWeight: p.displayWeight }">{{ p.name }}</span>
        <span class="opacity-60 text-xs shrink-0">{{ p.note }}</span>
      </button>
    </div>

    <!-- Tab 2: Custom real-font dropdowns + weight pills + Japanese typography -->
    <div v-if="activeTab === 'detail'" class="flex flex-col gap-2">
      <!-- Display font -->
      <div class="flex flex-col gap-1">
        <div class="i484-form-row">
          <span class="opacity-75 text-xs">見出し</span>
          <button
            type="button"
            class="i484-picker-trigger"
            @click="openPicker = openPicker === 'display' ? null : 'display'"
          >
            <span class="truncate" :style="{ fontFamily: displayFont, fontWeight: displayWeight }">{{ displayLabel }}</span>
            <span class="opacity-50 text-xs">▾</span>
          </button>
        </div>
        <div v-if="openPicker === 'display'" class="i484-picker-menu">
          <button
            v-for="opt in FONT_OPTIONS"
            :key="'d-' + opt.id"
            type="button"
            class="i484-picker-option"
            :class="{ 'is-selected': displayFont === opt.value }"
            @click="pickFont('display', opt)"
          >
            <span :style="{ fontFamily: opt.value, fontWeight: opt.weights[opt.weights.length - 1] }">{{ opt.label }}</span>
            <span class="opacity-50 text-10px">{{ opt.source }}</span>
          </button>
        </div>
        <div v-if="displayOption && displayOption.weights.length > 1" class="i484-weight-row">
          <span class="opacity-50 text-10px">太さ</span>
          <div class="flex gap-1 flex-wrap">
            <button
              v-for="w in displayOption.weights"
              :key="'dw-' + w"
              type="button"
              class="i484-weight-pill"
              :class="{ 'is-on': displayWeight === w }"
              :style="{ fontFamily: displayFont, fontWeight: w }"
              @click="displayWeight = w"
            >
              {{ w }}
            </button>
          </div>
        </div>
      </div>

      <!-- Sans font -->
      <div class="flex flex-col gap-1">
        <div class="i484-form-row">
          <span class="opacity-75 text-xs">本文</span>
          <button
            type="button"
            class="i484-picker-trigger"
            @click="openPicker = openPicker === 'sans' ? null : 'sans'"
          >
            <span class="truncate" :style="{ fontFamily: sansFont, fontWeight: sansWeight }">{{ sansLabel }}</span>
            <span class="opacity-50 text-xs">▾</span>
          </button>
        </div>
        <div v-if="openPicker === 'sans'" class="i484-picker-menu">
          <button
            v-for="opt in FONT_OPTIONS"
            :key="'s-' + opt.id"
            type="button"
            class="i484-picker-option"
            :class="{ 'is-selected': sansFont === opt.value }"
            @click="pickFont('sans', opt)"
          >
            <span :style="{ fontFamily: opt.value, fontWeight: opt.weights[0] }">{{ opt.label }}</span>
            <span class="opacity-50 text-10px">{{ opt.source }}</span>
          </button>
        </div>
        <div v-if="sansOption && sansOption.weights.length > 1" class="i484-weight-row">
          <span class="opacity-50 text-10px">太さ</span>
          <div class="flex gap-1 flex-wrap">
            <button
              v-for="w in sansOption.weights"
              :key="'sw-' + w"
              type="button"
              class="i484-weight-pill"
              :class="{ 'is-on': sansWeight === w }"
              :style="{ fontFamily: sansFont, fontWeight: w }"
              @click="sansWeight = w"
            >
              {{ w }}
            </button>
          </div>
        </div>
      </div>

      <!-- Mono font -->
      <div class="flex flex-col gap-1">
        <div class="i484-form-row">
          <span class="opacity-75 text-xs">コード</span>
          <button
            type="button"
            class="i484-picker-trigger"
            @click="openPicker = openPicker === 'mono' ? null : 'mono'"
          >
            <span class="truncate" :style="{ fontFamily: monoFont }">{{ monoLabel }}</span>
            <span class="opacity-50 text-xs">▾</span>
          </button>
        </div>
        <div v-if="openPicker === 'mono'" class="i484-picker-menu">
          <button
            v-for="opt in MONO_OPTIONS"
            :key="'m-' + opt.id"
            type="button"
            class="i484-picker-option"
            :class="{ 'is-selected': monoFont === opt.value }"
            @click="pickFont('mono', opt)"
          >
            <span :style="{ fontFamily: opt.value }">{{ opt.label }}</span>
            <span class="opacity-50 text-10px">{{ opt.source }}</span>
          </button>
        </div>
      </div>

      <div class="h-1px opacity-10 bg-current w-full my-0.5" />
      <label class="flex items-center justify-between text-xs cursor-pointer">
        <span class="opacity-75">約物詰め（palt）</span>
        <input v-model="paltEnabled" type="checkbox" />
      </label>
      <div class="flex flex-col gap-1.5">
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="opacity-75">見出し倍率 ({{ Math.round(headingScale * 100) }}%)</span>
          <input v-model.number="headingScale" type="range" min="0.75" max="1.3" step="0.05" class="w-32" />
        </div>
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="opacity-75">本文倍率 ({{ Math.round(bodyScale * 100) }}%)</span>
          <input v-model.number="bodyScale" type="range" min="0.8" max="1.25" step="0.05" class="w-32" />
        </div>
        <div class="flex items-center justify-between gap-2 text-xs">
          <span class="opacity-75">コード・注釈 ({{ Math.round(monoScale * 100) }}%)</span>
          <input v-model.number="monoScale" type="range" min="0.8" max="1.25" step="0.05" class="w-32" />
        </div>
      </div>
    </div>

    <!-- Tab 3: Local macOS fonts grouped by family with per-weight buttons -->
    <div v-if="activeTab === 'local'" class="flex flex-col gap-1.5">
      <input
        v-model="localSearch"
        type="text"
        class="i484-native-input"
        placeholder="書体名で検索..."
      />
      <div class="i484-local-scroll">
        <div v-if="groupedLocalFonts.length === 0" class="text-xs opacity-60 py-2 text-center">
          該当するローカル書体がありません
        </div>
        <div v-for="group in groupedLocalFonts" :key="group.family" class="i484-local-group">
          <div class="i484-local-head">
            <span
              class="truncate text-xs font-medium"
              :style="{ fontFamily: `'${group.variants[0].rawName}', sans-serif` }"
            >
              {{ group.family }}
            </span>
            <span class="opacity-50 text-10px shrink-0">{{ group.variants.length }}種</span>
          </div>
          <div class="flex flex-col gap-1 mt-1">
            <div v-for="v in group.variants" :key="v.rawName" class="i484-local-variant">
              <span
                class="truncate text-11px"
                :style="{ fontFamily: `'${v.rawName}', sans-serif`, fontWeight: v.weight }"
              >
                {{ v.label }} · あいうABC
              </span>
              <span class="flex gap-1 shrink-0">
                <button type="button" class="i484-mini-btn" @click="selectLocalVariant('display', v.rawName, v.weight)">見出し</button>
                <button type="button" class="i484-mini-btn" @click="selectLocalVariant('sans', v.rawName, v.weight)">本文</button>
              </span>
            </div>
          </div>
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
  width: 336px;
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
  font-size: 13px;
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

.i484-picker-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
  min-width: 0;
  background: rgba(128, 128, 128, 0.1);
  color: inherit;
  border: 1px solid rgba(128, 128, 128, 0.24);
  border-radius: 4px;
  padding: 5px 8px;
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
}

.i484-picker-menu {
  margin-left: 52px;
  max-height: 164px;
  overflow-y: auto;
  border: 1px solid rgba(128, 128, 128, 0.26);
  border-radius: 4px;
  padding: 3px;
  display: flex;
  flex-direction: column;
  gap: 1px;
  background: rgba(128, 128, 128, 0.06);
}

.i484-picker-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  text-align: left;
  background: transparent;
  color: inherit;
  border: none;
  padding: 5px 7px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 13px;
}

.i484-picker-option:hover {
  background: rgba(128, 128, 128, 0.14);
}

.i484-picker-option.is-selected {
  background: rgba(128, 128, 128, 0.22);
}

.i484-weight-row {
  margin-left: 52px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.i484-weight-pill {
  border: 1px solid rgba(128, 128, 128, 0.26);
  background: transparent;
  color: inherit;
  font-size: 10.5px;
  padding: 1px 6px;
  border-radius: 3px;
  cursor: pointer;
  opacity: 0.72;
}

.i484-weight-pill.is-on {
  background: rgba(128, 128, 128, 0.24);
  border-color: currentColor;
  opacity: 1;
}

.i484-native-input {
  width: 100%;
  background: rgba(128, 128, 128, 0.1);
  color: inherit;
  border: 1px solid rgba(128, 128, 128, 0.24);
  border-radius: 4px;
  padding: 5px 8px;
  font-size: 12px;
}

.i484-local-scroll {
  max-height: 210px;
  overflow-y: auto;
  border: 1px solid rgba(128, 128, 128, 0.2);
  border-radius: 4px;
  padding: 4px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.i484-local-group {
  border-bottom: 1px solid rgba(128, 128, 128, 0.14);
  padding-bottom: 6px;
}

.i484-local-group:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.i484-local-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 2px 4px;
}

.i484-local-variant {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 3px 4px;
  border-radius: 3px;
}

.i484-local-variant:hover {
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
  background: #141413;
  color: #f5f5f5;
  border-color: transparent;
  font-weight: 600;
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
