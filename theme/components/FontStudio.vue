<script setup lang="ts">
import { computed, ref, watch } from 'vue'

type FontSource = 'Web' | 'OS' | 'ローカル'
type SourceFilter = 'all' | FontSource

interface FontVariant {
  label: string
  weight: number
  value: string
  group?: string
}

interface UnifiedFontOption {
  id: string
  label: string
  previewFamily: string
  source: FontSource
  gf?: string
  variants: FontVariant[]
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

const WEB_PRESETS: FontPreset[] = [
  {
    id: 'i484-house',
    name: 'i484 ハウス（標準）',
    note: '源ノ角ゴ Heavy × M PLUS Rounded',
    display: '"Source Han Sans JP Heavy", "Hiragino Kaku Gothic ProN", sans-serif',
    sans: '"YuGothic", "Yu Gothic", "Hiragino Kaku Gothic ProN", "Hiragino Sans", "Noto Sans JP", sans-serif',
    mono: '"M PLUS Rounded 1c", ui-monospace, monospace',
    displayWeight: 900,
    sansWeight: 400,
  },
  {
    id: 'ibm-plex',
    name: 'IBM Plex',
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

function makeStaticOption(
  id: string,
  label: string,
  value: string,
  weights: number[],
  source: 'Web' | 'OS',
  gf?: string,
): UnifiedFontOption {
  return {
    id,
    label,
    previewFamily: value,
    source,
    gf,
    variants: weights.map((w) => ({ label: String(w), weight: w, value })),
  }
}

const STATIC_FONT_OPTIONS: UnifiedFontOption[] = [
  makeStaticOption('ibm', 'IBM Plex Sans JP', '"IBM Plex Sans JP", sans-serif', [400, 500, 600, 700], 'Web', 'IBM+Plex+Sans+JP:wght@400;500;600;700'),
  makeStaticOption('shippori', 'Shippori Mincho B1', '"Shippori Mincho B1", serif', [500, 600, 700, 800], 'Web', 'Shippori+Mincho+B1:wght@500;600;700;800'),
  makeStaticOption('zen-mincho', 'Zen Old Mincho', '"Zen Old Mincho", serif', [400, 500, 700, 900], 'Web', 'Zen+Old+Mincho:wght@400;500;700;900'),
  makeStaticOption('kaisei', 'Kaisei Opti', '"Kaisei Opti", serif', [400, 500, 700], 'Web', 'Kaisei+Opti:wght@400;500;700'),
  makeStaticOption('zen-kaku', 'Zen Kaku Gothic New', '"Zen Kaku Gothic New", sans-serif', [400, 500, 700, 900], 'Web', 'Zen+Kaku+Gothic+New:wght@400;500;700;900'),
  makeStaticOption('biz-ud', 'BIZ UDPGothic', '"BIZ UDPGothic", sans-serif', [400, 700], 'Web', 'BIZ+UDPGothic:wght@400;700'),
  makeStaticOption('instrument', 'Instrument Serif × Zen角ゴ', '"Instrument Serif", "Zen Kaku Gothic New", sans-serif', [400, 500, 700], 'Web', 'Instrument+Serif:ital@0;1&family=Zen+Kaku+Gothic+New:wght@400;500;700'),
  makeStaticOption('mplus2', 'M PLUS 2', '"M PLUS 2", sans-serif', [400, 500, 700, 800], 'Web', 'M+PLUS+2:wght@400;500;700;800'),
  makeStaticOption('hira-kaku', 'ヒラギノ角ゴ ProN', '"Hiragino Kaku Gothic ProN", sans-serif', [300, 600], 'OS'),
  makeStaticOption('hira-min', 'ヒラギノ明朝 ProN', '"Hiragino Mincho ProN", serif', [300, 600], 'OS'),
  makeStaticOption('yu-min', '游明朝', '"YuMincho", "Yu Mincho", serif', [400, 600, 700], 'OS'),
  makeStaticOption('yu-goth', '游ゴシック', '"YuGothic", "Yu Gothic", sans-serif', [400, 500, 700], 'OS'),
]

const STATIC_MONO_OPTIONS: UnifiedFontOption[] = [
  makeStaticOption('ibm-mono', 'IBM Plex Mono', '"IBM Plex Mono", monospace', [400, 600], 'Web', 'IBM+Plex+Mono:wght@400;600'),
  makeStaticOption('jb-mono', 'JetBrains Mono', '"JetBrains Mono", monospace', [400, 600, 700], 'Web', 'JetBrains+Mono:wght@400;600;700'),
  makeStaticOption('sf-mono', 'SF Mono / システム等幅', 'ui-monospace, "SFMono-Regular", Menlo, monospace', [400, 600], 'OS'),
]

const WIDTH_TOKENS: Array<[RegExp, string]> = [
  [/[-_\s]?(Compressed)\b/i, 'Compressed'],
  [/[-_\s]?(Condensed)\b/i, 'Condensed'],
  [/[-_\s]?(Narrow)\b/i, 'Narrow'],
  [/[-_\s]?(Extended|Expanded|Wide)\b/i, 'Extended'],
  [/[-_\s]?(Normal)\b/i, '標準'],
]

const WEIGHT_NAMES: Array<[RegExp, string, number]> = [
  [/[-_\s]?(ExtraLight|UltraLight|W2)\b/i, 'ExtraLight', 200],
  [/[-_\s]?(Thin|W1)\b/i, 'Thin', 100],
  [/[-_\s]?(Light|W3)\b/i, 'Light', 300],
  [/[-_\s]?(Book)\b/i, 'Book', 350],
  [/[-_\s]?(Regular|W4)\b/i, 'Regular', 400],
  [/[-_\s]?(Medium|W5)\b/i, 'Medium', 500],
  [/[-_\s]?(SemiBold|DemiBold|W6)\b/i, 'SemiBold', 600],
  [/[-_\s]?(ExtraBold|UltraBold|W8)\b/i, 'ExtraBold', 800],
  [/[-_\s]?(Heavy)\b/i, 'Heavy', 850],
  [/[-_\s]?(Black|W9)\b/i, 'Black', 900],
  [/[-_\s]?(Bold|W7)\b/i, 'Bold', 700],
]

interface PigmentOption {
  id: string
  name: string
  hex: string
  ink: string
  token?: string
  note?: string
}

const PIGMENT_OPTIONS: PigmentOption[] = [
  { id: 'ink', name: '墨（無彩色）', hex: '#121212', ink: '#ffffff', note: '既定モノクロ' },
  { id: 'shu', name: '朱', hex: '#c23b2b', ink: '#ffffff', token: 'var(--slide-pigment-shu, #c23b2b)' },
  { id: 'koubai', name: '紅梅', hex: '#d13267', ink: '#ffffff', token: 'var(--slide-pigment-koubai, #d13267)' },
  { id: 'kaki', name: '柿', hex: '#b8542c', ink: '#ffffff', token: 'var(--slide-pigment-kaki, #b8542c)' },
  { id: 'oudo', name: '黄土', hex: '#d6941e', ink: '#161616', token: 'var(--slide-pigment-oudo, #d6941e)', note: '墨文字' },
  { id: 'kihada', name: '黄蘗', hex: '#dfdf24', ink: '#161616', token: 'var(--slide-pigment-kihada, #dfdf24)', note: '墨文字' },
  { id: 'wakakusa', name: '若草', hex: '#537d25', ink: '#ffffff', token: 'var(--slide-pigment-wakakusa, #537d25)' },
  { id: 'fukamidori', name: '深緑', hex: '#22734e', ink: '#ffffff', token: 'var(--slide-pigment-fukamidori, #22734e)' },
  { id: 'seiji', name: '青磁', hex: '#1f7578', ink: '#ffffff', token: 'var(--slide-pigment-seiji, #1f7578)' },
  { id: 'asagi', name: '浅葱', hex: '#2c749e', ink: '#ffffff', token: 'var(--slide-pigment-asagi, #2c749e)' },
  { id: 'ai', name: '藍', hex: '#255091', ink: '#ffffff', token: 'var(--slide-pigment-ai, #255091)' },
  { id: 'fujizumi', name: '藤墨', hex: '#5f518a', ink: '#ffffff', token: 'var(--slide-pigment-fujizumi, #5f518a)' },
  { id: 'haicha', name: '灰茶', hex: '#6b6054', ink: '#ffffff', token: 'var(--slide-pigment-haicha, #6b6054)' },
]

const props = defineProps<{
  open: boolean
}>()

const activeTab = ref<'preset' | 'detail' | 'color'>('preset')
const selectedPigmentId = ref<string | null>(null)
const selectedPigment = computed(() => PIGMENT_OPTIONS.find((p) => p.id === selectedPigmentId.value) ?? null)
const openPicker = ref<'display' | 'sans' | 'mono' | null>(null)
const sourceFilter = ref<SourceFilter>('all')
const pickerSearch = ref('')

const displayFont = ref(WEB_PRESETS[0].display)
const sansFont = ref(WEB_PRESETS[0].sans)
const monoFont = ref(WEB_PRESETS[0].mono)
const displayWeight = ref(900)
const sansWeight = ref(400)
const paltEnabled = ref(true)
const headingScale = ref(1)
const bodyScale = ref(1)
const monoScale = ref(1)
const localFonts = ref<string[]>([])
const canSave = ref(false)
const saving = ref(false)
const statusMsg = ref('')

function normalizePrimaryFont(stack: string): string {
  return stack.split(',')[0].replace(/["']/g, '').trim().toLowerCase()
}

// Convert local font names into UnifiedFontOption grouped by base family (combining widths & weights)
const localFontOptions = computed<UnifiedFontOption[]>(() => {
  const map = new Map<string, UnifiedFontOption>()

  for (const rawName of localFonts.value) {
    let base = rawName
    let widthGroup = '標準'
    let variantLabel = 'Regular'
    let weight = 400

    for (const [regex, wGroup] of WIDTH_TOKENS) {
      if (regex.test(base)) {
        widthGroup = wGroup
        base = base.replace(regex, ' ')
        break
      }
    }

    for (const [regex, wLabel, wNum] of WEIGHT_NAMES) {
      if (regex.test(base)) {
        variantLabel = wLabel
        weight = wNum
        base = base.replace(regex, ' ')
        break
      }
    }

    base = base.replace(/[-_]+/g, ' ').replace(/\s+/g, ' ').trim()
    if (!base) base = rawName

    const stackValue = `"${rawName}", "Hiragino Kaku Gothic ProN", sans-serif`
    const variant: FontVariant = { label: variantLabel, weight, value: stackValue, group: widthGroup }
    const existing = map.get(base)
    if (existing) {
      if (!existing.variants.some((v) => v.value === stackValue)) {
        existing.variants.push(variant)
      }
    } else {
      map.set(base, {
        id: `local-${base.toLowerCase().replace(/\s+/g, '-')}`,
        label: base,
        previewFamily: stackValue,
        source: 'ローカル',
        variants: [variant],
      })
    }
  }

  return Array.from(map.values()).map((opt) => {
    const sorted = [...opt.variants].sort((a, b) => {
      const ga = a.group === '標準' ? 0 : 1
      const gb = b.group === '標準' ? 0 : 1
      if (ga !== gb) return ga - gb
      if ((a.group ?? '') !== (b.group ?? '')) return (a.group ?? '').localeCompare(b.group ?? '')
      return a.weight - b.weight
    })
    const preview = sorted.find((v) => v.group === '標準' && v.weight >= 400 && v.weight <= 500)
      ?? sorted.find((v) => v.group === '標準')
      ?? sorted[0]
    return {
      ...opt,
      previewFamily: preview.value,
      variants: sorted,
    }
  })
})

function variantGroups(opt: UnifiedFontOption): Array<{ label: string; variants: FontVariant[] }> {
  const groups = new Map<string, FontVariant[]>()
  for (const v of opt.variants) {
    const key = v.group ?? '標準'
    const list = groups.get(key)
    if (list) list.push(v)
    else groups.set(key, [v])
  }
  return Array.from(groups.entries()).map(([label, variants]) => ({ label, variants }))
}

function activeWidthGroup(target: 'display' | 'sans', opt: UnifiedFontOption): string {
  const groups = variantGroups(opt)
  if (groups.length <= 1) return groups[0]?.label ?? '標準'
  const currentFont = target === 'display' ? displayFont.value : sansFont.value
  const primary = normalizePrimaryFont(currentFont)
  const matched = opt.variants.find((v) => normalizePrimaryFont(v.value) === primary)
  return matched?.group ?? groups[0].label
}

function activeGroupVariants(target: 'display' | 'sans', opt: UnifiedFontOption): FontVariant[] {
  const groups = variantGroups(opt)
  if (groups.length <= 1) return opt.variants
  const current = activeWidthGroup(target, opt)
  return groups.find((g) => g.label === current)?.variants ?? groups[0].variants
}

function pickWidthGroup(target: 'display' | 'sans', opt: UnifiedFontOption, groupLabel: string) {
  const grp = variantGroups(opt).find((g) => g.label === groupLabel)
  if (!grp || grp.variants.length === 0) return
  const currentWeight = target === 'display' ? displayWeight.value : sansWeight.value
  const chosen = grp.variants.reduce((best, cur) =>
    Math.abs(cur.weight - currentWeight) < Math.abs(best.weight - currentWeight) ? cur : best,
  )
  pickVariant(target, chosen)
}

function weightGridStyle(count: number): Record<string, string> {
  const cols = count <= 5 ? count : 3
  return { gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }
}

const allDisplaySansOptions = computed<UnifiedFontOption[]>(() => [
  ...STATIC_FONT_OPTIONS,
  ...localFontOptions.value,
])

const allMonoOptions = computed<UnifiedFontOption[]>(() => [
  ...STATIC_MONO_OPTIONS,
  ...localFontOptions.value,
])

function filterOptions(options: UnifiedFontOption[]): UnifiedFontOption[] {
  const q = pickerSearch.value.trim().toLowerCase()
  return options.filter((opt) => {
    if (sourceFilter.value !== 'all' && opt.source !== sourceFilter.value) return false
    if (q && !opt.label.toLowerCase().includes(q) && !opt.source.toLowerCase().includes(q)) return false
    return true
  })
}

const filteredDisplaySansOptions = computed(() => filterOptions(allDisplaySansOptions.value))
const filteredMonoOptions = computed(() => filterOptions(allMonoOptions.value))

function findOptionForStack(options: UnifiedFontOption[], stack: string): UnifiedFontOption | undefined {
  const primary = normalizePrimaryFont(stack)
  return options.find((opt) =>
    opt.variants.some((v) => normalizePrimaryFont(v.value) === primary),
  )
}

const displayOption = computed(() => findOptionForStack(allDisplaySansOptions.value, displayFont.value))
const sansOption = computed(() => findOptionForStack(allDisplaySansOptions.value, sansFont.value))
const monoOption = computed(() => findOptionForStack(allMonoOptions.value, monoFont.value))

const displayLabel = computed(() => displayOption.value?.label ?? displayFont.value.split(',')[0].replace(/["']/g, ''))
const sansLabel = computed(() => sansOption.value?.label ?? sansFont.value.split(',')[0].replace(/["']/g, ''))
const monoLabel = computed(() => monoOption.value?.label ?? monoFont.value.split(',')[0].replace(/["']/g, ''))

function isVariantSelected(target: 'display' | 'sans', opt: UnifiedFontOption, v: FontVariant): boolean {
  const currentFont = target === 'display' ? displayFont.value : sansFont.value
  const currentWeight = target === 'display' ? displayWeight.value : sansWeight.value
  if (opt.source === 'ローカル') {
    return normalizePrimaryFont(currentFont) === normalizePrimaryFont(v.value)
  }
  return currentWeight === v.weight
}

function sourceBadgeClass(source?: FontSource): string {
  if (source === 'Web') return 'is-web'
  if (source === 'OS') return 'is-os'
  if (source === 'ローカル') return 'is-local'
  return ''
}

function togglePicker(target: 'display' | 'sans' | 'mono') {
  if (openPicker.value === target) {
    openPicker.value = null
  } else {
    openPicker.value = target
    pickerSearch.value = ''
    sourceFilter.value = 'all'
  }
}

function pickFont(target: 'display' | 'sans' | 'mono', opt: UnifiedFontOption) {
  const preferredPool = opt.variants.some((v) => v.group === '標準')
    ? opt.variants.filter((v) => v.group === '標準')
    : opt.variants

  if (target === 'display') {
    const chosen = preferredPool.find((v) => v.weight === displayWeight.value)
      ?? preferredPool[preferredPool.length - 1]
    displayFont.value = chosen.value
    displayWeight.value = chosen.weight
  } else if (target === 'sans') {
    const chosen = preferredPool.find((v) => v.weight === sansWeight.value)
      ?? preferredPool.find((v) => v.weight === 400)
      ?? preferredPool[0]
    sansFont.value = chosen.value
    sansWeight.value = chosen.weight
  } else {
    monoFont.value = preferredPool[0].value
  }
  openPicker.value = null
}

function pickVariant(target: 'display' | 'sans', v: FontVariant) {
  if (target === 'display') {
    displayFont.value = v.value
    displayWeight.value = v.weight
  } else {
    sansFont.value = v.value
    sansWeight.value = v.weight
  }
}

function ensurePreviewFontsLoaded() {
  if (typeof document === 'undefined') return
  if (document.getElementById('i484-picker-preview-gf')) return
  const families = Array.from(new Set([...STATIC_FONT_OPTIONS, ...STATIC_MONO_OPTIONS].map((o) => o.gf).filter(Boolean)))
  if (families.length === 0) return
  const link = document.createElement('link')
  link.id = 'i484-picker-preview-gf'
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&')}&display=swap`
  document.head.appendChild(link)
}

function buildGoogleFontsUrl(): string {
  const families = new Set<string>()
  const activePrimaries = new Set([
    normalizePrimaryFont(displayFont.value),
    normalizePrimaryFont(sansFont.value),
    normalizePrimaryFont(monoFont.value),
  ])
  for (const choice of [...STATIC_FONT_OPTIONS, ...STATIC_MONO_OPTIONS]) {
    if (choice.gf && activePrimaries.has(normalizePrimaryFont(choice.previewFamily))) {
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

  const colorVars = selectedPigment.value
    ? `
      --slide-accent: ${selectedPigment.value.token ?? selectedPigment.value.hex} !important;
      --slide-accent-soft: color-mix(in srgb, ${selectedPigment.value.hex} 8%, var(--slide-surface)) !important;
      --slide-accent-contrast: ${selectedPigment.value.ink} !important;
    `
    : ''

  styleEl.textContent = `
    :root, html.dark {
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
      ${colorVars}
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

function applyPreset(preset: FontPreset) {
  displayFont.value = preset.display
  sansFont.value = preset.sans
  monoFont.value = preset.mono
  displayWeight.value = preset.displayWeight
  sansWeight.value = preset.sansWeight
  statusMsg.value = `適用中：${preset.name}`
}

function applyPigment(p: PigmentOption) {
  selectedPigmentId.value = p.id
  applyLivePreview()
  statusMsg.value = `配色：${p.name} (${p.hex.toUpperCase()})`
}

function resetPreview() {
  const styleEl = document.getElementById('i484-live-font-style')
  if (styleEl) styleEl.remove()
  displayFont.value = WEB_PRESETS[0].display
  sansFont.value = WEB_PRESETS[0].sans
  monoFont.value = WEB_PRESETS[0].mono
  headingScale.value = 1
  bodyScale.value = 1
  monoScale.value = 1
  displayWeight.value = 900
  sansWeight.value = 400
  paltEnabled.value = true
  selectedPigmentId.value = null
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
        accent: selectedPigment.value ? (selectedPigment.value.token ?? selectedPigment.value.hex) : undefined,
        accentHex: selectedPigment.value?.hex,
        accentContrast: selectedPigment.value?.ink,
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

watch([displayFont, sansFont, monoFont, displayWeight, sansWeight, paltEnabled, headingScale, bodyScale, monoScale, selectedPigmentId], () => {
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
      <button type="button" :class="{ 'is-on': activeTab === 'preset' }" @click="activeTab = 'preset'">書体セット</button>
      <button type="button" :class="{ 'is-on': activeTab === 'detail' }" @click="activeTab = 'detail'">個別・組版</button>
      <button type="button" :class="{ 'is-on': activeTab === 'color' }" @click="activeTab = 'color'">配色</button>
    </div>

    <!-- Tab 3: i484 12 Japanese matte pigments + ink monochrome -->
    <div v-if="activeTab === 'color'" class="flex flex-col gap-2">
      <button
        type="button"
        class="i484-row-btn"
        :class="{ 'is-pigment-selected': selectedPigmentId === 'ink' }"
        @click="applyPigment(PIGMENT_OPTIONS[0])"
      >
        <span class="flex items-center gap-2">
          <span class="i484-swatch-dot" style="background: #121212" />
          <span class="font-bold">墨（無彩色）</span>
        </span>
        <span class="opacity-60 text-xs">既定モノクロ</span>
      </button>

      <div class="i484-pigment-grid">
        <button
          v-for="p in PIGMENT_OPTIONS.slice(1)"
          :key="p.id"
          type="button"
          class="i484-pigment-btn"
          :class="{ 'is-selected': selectedPigmentId === p.id }"
          @click="applyPigment(p)"
        >
          <span class="i484-pigment-bar" :style="{ background: p.hex }" />
          <span class="i484-pigment-meta">
            <span class="i484-pigment-name">{{ p.name }}</span>
            <span class="i484-pigment-hex">{{ p.note ?? p.hex.toUpperCase() }}</span>
          </span>
        </button>
      </div>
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

    <!-- Tab 2: Unified Web / OS / Local font pickers + weight pills + Japanese typography -->
    <div v-if="activeTab === 'detail'" class="flex flex-col gap-2">
      <!-- Display font -->
      <div class="flex flex-col gap-1">
        <div class="i484-form-row">
          <span class="opacity-75 text-xs">見出し</span>
          <button
            type="button"
            class="i484-picker-trigger"
            @click="togglePicker('display')"
          >
            <span class="truncate" :style="{ fontFamily: displayFont, fontWeight: displayWeight }">{{ displayLabel }}</span>
            <span class="flex items-center gap-1.5 shrink-0">
              <span v-if="displayOption" class="i484-src-badge" :class="sourceBadgeClass(displayOption.source)">{{ displayOption.source }}</span>
              <span class="opacity-50 text-xs">▾</span>
            </span>
          </button>
        </div>

        <div v-if="openPicker === 'display'" class="i484-picker-menu">
          <div class="i484-picker-controls">
            <div class="i484-filter-pills">
              <button type="button" :class="{ 'is-on': sourceFilter === 'all' }" @click="sourceFilter = 'all'">すべて</button>
              <button type="button" :class="{ 'is-on': sourceFilter === 'Web' }" @click="sourceFilter = 'Web'">Web</button>
              <button type="button" :class="{ 'is-on': sourceFilter === 'OS' }" @click="sourceFilter = 'OS'">OS</button>
              <button type="button" :class="{ 'is-on': sourceFilter === 'ローカル' }" @click="sourceFilter = 'ローカル'">ローカル ({{ localFontOptions.length }})</button>
            </div>
            <input v-model="pickerSearch" type="text" class="i484-picker-search" placeholder="書体名で検索..." />
          </div>
          <div class="i484-picker-list">
            <div v-if="filteredDisplaySansOptions.length === 0" class="text-xs opacity-60 py-2 text-center">
              該当する書体がありません
            </div>
            <button
              v-for="opt in filteredDisplaySansOptions"
              :key="'d-' + opt.id"
              type="button"
              class="i484-picker-option"
              :class="{ 'is-selected': displayOption?.id === opt.id }"
              @click="pickFont('display', opt)"
            >
              <span class="truncate" :style="{ fontFamily: opt.previewFamily, fontWeight: opt.variants[opt.variants.length - 1].weight }">
                {{ opt.label }}
              </span>
              <span class="flex items-center gap-1 shrink-0">
                <span v-if="opt.variants.length > 1" class="opacity-45 text-10px">{{ opt.variants.length }}種</span>
                <span class="i484-src-badge" :class="sourceBadgeClass(opt.source)">{{ opt.source }}</span>
              </span>
            </button>
          </div>
        </div>

        <template v-if="displayOption && displayOption.variants.length > 1">
          <div v-if="variantGroups(displayOption).length > 1" class="i484-sub-row">
            <span class="i484-sub-label">字幅</span>
            <div class="i484-width-seg" :style="{ gridTemplateColumns: `repeat(${variantGroups(displayOption).length}, minmax(0, 1fr))` }">
              <button
                v-for="grp in variantGroups(displayOption)"
                :key="'dg-' + grp.label"
                type="button"
                class="i484-width-tab"
                :class="{ 'is-on': activeWidthGroup('display', displayOption) === grp.label }"
                @click="pickWidthGroup('display', displayOption, grp.label)"
              >
                {{ grp.label }}
              </button>
            </div>
          </div>
          <div class="i484-sub-row">
            <span class="i484-sub-label">太さ</span>
            <div class="i484-weight-grid" :style="weightGridStyle(activeGroupVariants('display', displayOption).length)">
              <button
                v-for="v in activeGroupVariants('display', displayOption)"
                :key="'dw-' + v.value + '-' + v.weight"
                type="button"
                class="i484-weight-cell"
                :class="{ 'is-on': isVariantSelected('display', displayOption, v) }"
                :style="{ fontFamily: v.value, fontWeight: v.weight }"
                @click="pickVariant('display', v)"
              >
                {{ v.label }}
              </button>
            </div>
          </div>
        </template>
      </div>

      <!-- Sans font -->
      <div class="flex flex-col gap-1">
        <div class="i484-form-row">
          <span class="opacity-75 text-xs">本文</span>
          <button
            type="button"
            class="i484-picker-trigger"
            @click="togglePicker('sans')"
          >
            <span class="truncate" :style="{ fontFamily: sansFont, fontWeight: sansWeight }">{{ sansLabel }}</span>
            <span class="flex items-center gap-1.5 shrink-0">
              <span v-if="sansOption" class="i484-src-badge" :class="sourceBadgeClass(sansOption.source)">{{ sansOption.source }}</span>
              <span class="opacity-50 text-xs">▾</span>
            </span>
          </button>
        </div>

        <div v-if="openPicker === 'sans'" class="i484-picker-menu">
          <div class="i484-picker-controls">
            <div class="i484-filter-pills">
              <button type="button" :class="{ 'is-on': sourceFilter === 'all' }" @click="sourceFilter = 'all'">すべて</button>
              <button type="button" :class="{ 'is-on': sourceFilter === 'Web' }" @click="sourceFilter = 'Web'">Web</button>
              <button type="button" :class="{ 'is-on': sourceFilter === 'OS' }" @click="sourceFilter = 'OS'">OS</button>
              <button type="button" :class="{ 'is-on': sourceFilter === 'ローカル' }" @click="sourceFilter = 'ローカル'">ローカル ({{ localFontOptions.length }})</button>
            </div>
            <input v-model="pickerSearch" type="text" class="i484-picker-search" placeholder="書体名で検索..." />
          </div>
          <div class="i484-picker-list">
            <div v-if="filteredDisplaySansOptions.length === 0" class="text-xs opacity-60 py-2 text-center">
              該当する書体がありません
            </div>
            <button
              v-for="opt in filteredDisplaySansOptions"
              :key="'s-' + opt.id"
              type="button"
              class="i484-picker-option"
              :class="{ 'is-selected': sansOption?.id === opt.id }"
              @click="pickFont('sans', opt)"
            >
              <span class="truncate" :style="{ fontFamily: opt.previewFamily, fontWeight: opt.variants[0].weight }">
                {{ opt.label }}
              </span>
              <span class="flex items-center gap-1 shrink-0">
                <span v-if="opt.variants.length > 1" class="opacity-45 text-10px">{{ opt.variants.length }}種</span>
                <span class="i484-src-badge" :class="sourceBadgeClass(opt.source)">{{ opt.source }}</span>
              </span>
            </button>
          </div>
        </div>

        <template v-if="sansOption && sansOption.variants.length > 1">
          <div v-if="variantGroups(sansOption).length > 1" class="i484-sub-row">
            <span class="i484-sub-label">字幅</span>
            <div class="i484-width-seg" :style="{ gridTemplateColumns: `repeat(${variantGroups(sansOption).length}, minmax(0, 1fr))` }">
              <button
                v-for="grp in variantGroups(sansOption)"
                :key="'sg-' + grp.label"
                type="button"
                class="i484-width-tab"
                :class="{ 'is-on': activeWidthGroup('sans', sansOption) === grp.label }"
                @click="pickWidthGroup('sans', sansOption, grp.label)"
              >
                {{ grp.label }}
              </button>
            </div>
          </div>
          <div class="i484-sub-row">
            <span class="i484-sub-label">太さ</span>
            <div class="i484-weight-grid" :style="weightGridStyle(activeGroupVariants('sans', sansOption).length)">
              <button
                v-for="v in activeGroupVariants('sans', sansOption)"
                :key="'sw-' + v.value + '-' + v.weight"
                type="button"
                class="i484-weight-cell"
                :class="{ 'is-on': isVariantSelected('sans', sansOption, v) }"
                :style="{ fontFamily: v.value, fontWeight: v.weight }"
                @click="pickVariant('sans', v)"
              >
                {{ v.label }}
              </button>
            </div>
          </div>
        </template>
      </div>

      <!-- Mono font -->
      <div class="flex flex-col gap-1">
        <div class="i484-form-row">
          <span class="opacity-75 text-xs">コード</span>
          <button
            type="button"
            class="i484-picker-trigger"
            @click="togglePicker('mono')"
          >
            <span class="truncate" :style="{ fontFamily: monoFont }">{{ monoLabel }}</span>
            <span class="flex items-center gap-1.5 shrink-0">
              <span v-if="monoOption" class="i484-src-badge" :class="sourceBadgeClass(monoOption.source)">{{ monoOption.source }}</span>
              <span class="opacity-50 text-xs">▾</span>
            </span>
          </button>
        </div>

        <div v-if="openPicker === 'mono'" class="i484-picker-menu">
          <div class="i484-picker-controls">
            <div class="i484-filter-pills">
              <button type="button" :class="{ 'is-on': sourceFilter === 'all' }" @click="sourceFilter = 'all'">すべて</button>
              <button type="button" :class="{ 'is-on': sourceFilter === 'Web' }" @click="sourceFilter = 'Web'">Web</button>
              <button type="button" :class="{ 'is-on': sourceFilter === 'OS' }" @click="sourceFilter = 'OS'">OS</button>
              <button type="button" :class="{ 'is-on': sourceFilter === 'ローカル' }" @click="sourceFilter = 'ローカル'">ローカル ({{ localFontOptions.length }})</button>
            </div>
            <input v-model="pickerSearch" type="text" class="i484-picker-search" placeholder="書体名で検索..." />
          </div>
          <div class="i484-picker-list">
            <div v-if="filteredMonoOptions.length === 0" class="text-xs opacity-60 py-2 text-center">
              該当する書体がありません
            </div>
            <button
              v-for="opt in filteredMonoOptions"
              :key="'m-' + opt.id"
              type="button"
              class="i484-picker-option"
              :class="{ 'is-selected': monoOption?.id === opt.id }"
              @click="pickFont('mono', opt)"
            >
              <span class="truncate" :style="{ fontFamily: opt.previewFamily }">{{ opt.label }}</span>
              <span class="i484-src-badge" :class="sourceBadgeClass(opt.source)">{{ opt.source }}</span>
            </button>
          </div>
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
  width: 344px;
  font-family: var(--slide-font-sans, "YuGothic", "Hiragino Kaku Gothic ProN", sans-serif);
}

.i484-seg {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
  padding: 2px;
  border-radius: var(--slide-radius, 2px);
  background: rgba(128, 128, 128, 0.12);
}

.i484-swatch-dot {
  width: 12px;
  height: 12px;
  border-radius: 1px;
  border: 1px solid rgba(128, 128, 128, 0.35);
  display: inline-block;
  flex-shrink: 0;
}

.i484-pigment-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}

.i484-pigment-btn {
  display: flex;
  flex-direction: column;
  padding: 0;
  border: 1px solid rgba(128, 128, 128, 0.28);
  border-radius: 2px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  overflow: hidden;
  text-align: left;
  transition: border-color 140ms ease, transform 90ms ease;
}

.i484-pigment-btn:hover {
  border-color: currentColor;
}

.i484-pigment-btn:active {
  transform: scale(0.98);
}

.i484-pigment-btn.is-selected {
  border-color: currentColor;
  box-shadow: inset 0 0 0 1px currentColor;
}

.i484-pigment-bar {
  display: block;
  width: 100%;
  height: 18px;
}

.i484-pigment-meta {
  display: flex;
  flex-direction: column;
  padding: 4px 6px 5px;
  gap: 1px;
}

.i484-pigment-name {
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.2;
}

.i484-pigment-hex {
  font-size: 9.5px;
  opacity: 0.62;
  font-variant-numeric: tabular-nums;
}

.i484-seg button {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 11.5px;
  padding: 4px 6px;
  border-radius: var(--slide-radius-sm, 1px);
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
  border-radius: var(--slide-radius-sm, 1px);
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
  border-radius: var(--slide-radius-sm, 1px);
  padding: 5px 8px;
  font-size: 12.5px;
  cursor: pointer;
  text-align: left;
}

.i484-picker-menu {
  margin-left: 52px;
  border: 1px solid rgba(128, 128, 128, 0.26);
  border-radius: var(--slide-radius, 2px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: rgba(128, 128, 128, 0.05);
}

.i484-picker-controls {
  padding: 5px;
  border-bottom: 1px solid rgba(128, 128, 128, 0.18);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.i484-filter-pills {
  display: flex;
  gap: 3px;
  flex-wrap: wrap;
}

.i484-filter-pills button {
  border: 1px solid rgba(128, 128, 128, 0.24);
  background: transparent;
  color: inherit;
  font-size: 10px;
  padding: 1px 6px;
  border-radius: var(--slide-radius-sm, 1px);
  cursor: pointer;
  opacity: 0.72;
}

.i484-filter-pills button.is-on {
  background: rgba(128, 128, 128, 0.24);
  border-color: currentColor;
  font-weight: 600;
  opacity: 1;
}

.i484-picker-search {
  width: 100%;
  background: rgba(128, 128, 128, 0.08);
  color: inherit;
  border: 1px solid rgba(128, 128, 128, 0.2);
  border-radius: var(--slide-radius-sm, 1px);
  padding: 3px 6px;
  font-size: 11px;
}

.i484-picker-list {
  max-height: 170px;
  overflow-y: auto;
  padding: 3px;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.i484-picker-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  width: 100%;
  min-width: 0;
  text-align: left;
  background: transparent;
  color: inherit;
  border: none;
  padding: 5px 7px;
  border-radius: var(--slide-radius-sm, 1px);
  cursor: pointer;
  font-size: 12.5px;
}

.i484-picker-option:hover {
  background: rgba(128, 128, 128, 0.14);
}

.i484-picker-option.is-selected {
  background: rgba(128, 128, 128, 0.22);
}

.i484-src-badge {
  display: inline-flex;
  align-items: center;
  font-size: 9.5px;
  font-weight: 600;
  line-height: 1;
  padding: 2px 5px;
  border-radius: var(--slide-radius-sm, 1px);
  letter-spacing: 0.02em;
}

.i484-src-badge.is-web {
  background: rgba(128, 128, 128, 0.16);
  color: inherit;
  opacity: 0.8;
}

:global(html.dark) .i484-src-badge.is-web {
  background: rgba(128, 128, 128, 0.2);
  color: inherit;
}

.i484-src-badge.is-os {
  background: rgba(128, 128, 128, 0.16);
  color: inherit;
  opacity: 0.8;
}

.i484-src-badge.is-local {
  background: rgba(128, 128, 128, 0.16);
  color: inherit;
  opacity: 0.8;
}

:global(html.dark) .i484-src-badge.is-local {
  background: rgba(128, 128, 128, 0.2);
  color: inherit;
}

.i484-sub-row {
  display: grid;
  grid-template-columns: 44px 1fr;
  align-items: start;
  gap: 8px;
}

.i484-sub-label {
  font-size: 10.5px;
  opacity: 0.52;
  padding-top: 5px;
  text-align: right;
  padding-right: 4px;
}

.i484-width-seg {
  display: grid;
  gap: 2px;
  padding: 2px;
  border-radius: var(--slide-radius, 2px);
  background: rgba(128, 128, 128, 0.1);
}

.i484-width-tab {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 11px;
  padding: 3px 6px;
  border-radius: var(--slide-radius-sm, 1px);
  cursor: pointer;
  opacity: 0.68;
  transition: background 120ms ease, opacity 120ms ease;
}

.i484-width-tab:hover {
  opacity: 0.92;
}

.i484-width-tab.is-on {
  background: #ffffff;
  color: #141413;
  font-weight: 600;
  opacity: 1;
  box-shadow: none;
  border: 1px solid rgba(128, 128, 128, 0.3);
}

:global(html.dark) .i484-width-tab.is-on {
  background: rgba(255, 255, 255, 0.18);
  color: #f5f5f5;
  box-shadow: none;
}

.i484-weight-grid {
  display: grid;
  gap: 2px;
  padding: 2px;
  border-radius: var(--slide-radius, 2px);
  background: rgba(128, 128, 128, 0.08);
}

.i484-weight-cell {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 11px;
  line-height: 1.25;
  padding: 4px 4px;
  border-radius: var(--slide-radius-sm, 1px);
  cursor: pointer;
  opacity: 0.72;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: background 120ms ease, opacity 120ms ease;
}

.i484-weight-cell:hover {
  background: rgba(128, 128, 128, 0.12);
  opacity: 0.95;
}

.i484-weight-cell.is-on {
  background: #ffffff;
  color: #141413;
  opacity: 1;
  box-shadow: none;
  border: 1px solid rgba(128, 128, 128, 0.3);
}

:global(html.dark) .i484-weight-cell.is-on {
  background: rgba(255, 255, 255, 0.2);
  color: #f5f5f5;
  box-shadow: none;
}

.i484-foot-btn {
  border: 1px solid rgba(128, 128, 128, 0.28);
  background: transparent;
  color: inherit;
  font-size: 12px;
  padding: 5px 10px;
  border-radius: var(--slide-radius-sm, 1px);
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
