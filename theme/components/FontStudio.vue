<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'

interface FontPreset {
  id: string
  name: string
  note: string
  display: string
  sans: string
  mono: string
  googleFamilies: string[]
}

const WEB_PRESETS: FontPreset[] = [
  {
    id: 'ibm-plex',
    name: 'IBM Plex（標準）',
    note: '精密・テック・UI 親和',
    display: '"IBM Plex Sans JP", "Hiragino Kaku Gothic ProN", sans-serif',
    sans: '"IBM Plex Sans JP", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
    googleFamilies: ['IBM+Plex+Sans+JP:wght@400;500;600;700', 'IBM+Plex+Mono:wght@400;600'],
  },
  {
    id: 'shippori',
    name: 'しっぽり明朝 × Zen角ゴ',
    note: '建築・静謐・大見出し映え',
    display: '"Shippori Mincho B1", "Hiragino Mincho ProN", serif',
    sans: '"Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
    googleFamilies: ['Shippori+Mincho+B1:wght@600;700;800', 'Zen+Kaku+Gothic+New:wght@400;500;700', 'IBM+Plex+Mono:wght@400;600'],
  },
  {
    id: 'instrument',
    name: 'Instrument Serif 混植',
    note: '欧文の色気 × 締まった和文',
    display: '"Instrument Serif", "Zen Kaku Gothic New", sans-serif',
    sans: '"Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"JetBrains Mono", ui-monospace, monospace',
    googleFamilies: ['Instrument+Serif:ital@0;1', 'Zen+Kaku+Gothic+New:wght@400;500;700', 'JetBrains+Mono:wght@400;600'],
  },
  {
    id: 'kaisei',
    name: '解星オプティ × Zen角ゴ',
    note: '軽やか・クラフト明朝',
    display: '"Kaisei Opti", "Hiragino Mincho ProN", serif',
    sans: '"Zen Kaku Gothic New", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
    googleFamilies: ['Kaisei+Opti:wght@500;700', 'Zen+Kaku+Gothic+New:wght@400;500;700', 'IBM+Plex+Mono:wght@400;600'],
  },
  {
    id: 'biz-ud',
    name: 'BIZ UDPゴシック',
    note: '配布資料・高視認性',
    display: '"BIZ UDPGothic", "Hiragino Kaku Gothic ProN", sans-serif',
    sans: '"BIZ UDPGothic", "Hiragino Kaku Gothic ProN", sans-serif',
    mono: '"IBM Plex Mono", ui-monospace, monospace',
    googleFamilies: ['BIZ+UDPGothic:wght@400;700', 'IBM+Plex+Mono:wght@400;600'],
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

const emit = defineEmits<{
  (e: 'close'): void
}>()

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
  statusMsg.value = `プレビュー中：${preset.name}`
}

function selectLocalFont(target: 'display' | 'sans', fontName: string) {
  const family = `"${fontName}", "Hiragino Kaku Gothic ProN", sans-serif`
  if (target === 'display') displayFont.value = family
  else sansFont.value = family
  statusMsg.value = `ローカル書体を適用：${fontName}`
}

function resetPreview() {
  const styleEl = document.getElementById('i484-live-font-style')
  if (styleEl) styleEl.remove()
  textScale.value = 1
  paltEnabled.value = true
  statusMsg.value = 'プレビューをリセットしました'
}

async function saveToDeck() {
  if (!canSave.value || saving.value) return
  saving.value = true
  statusMsg.value = 'style.css へ保存中...'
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
      statusMsg.value = 'style.css へ保存しました（PDF出力にも反映）'
    } else {
      statusMsg.value = `保存に失敗しました: ${data.error ?? res.status}`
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
})

function handleEscape(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open) {
    emit('close')
  }
}

onMounted(() => window.addEventListener('keydown', handleEscape))
onBeforeUnmount(() => window.removeEventListener('keydown', handleEscape))
</script>

<template>
  <aside v-if="open" class="i484-studio-drawer i484-screen-only" role="dialog" aria-label="フォント・日本語組版設定">
    <header class="i484-studio-head">
      <div>
        <div class="i484-studio-title">フォント・日本語組版</div>
        <div class="i484-studio-sub">選択するとリアルタイム反映</div>
      </div>
      <button type="button" class="i484-studio-close" @click="emit('close')">✕</button>
    </header>

    <div class="i484-studio-body">
      <section class="i484-studio-sec">
        <div class="i484-studio-label">クイック組み合わせ</div>
        <div class="i484-preset-list">
          <button
            v-for="p in WEB_PRESETS"
            :key="p.id"
            type="button"
            class="i484-preset-btn"
            @click="applyPreset(p)"
          >
            <span class="i484-preset-name">{{ p.name }}</span>
            <span class="i484-preset-note">{{ p.note }}</span>
          </button>
        </div>
      </section>

      <section class="i484-studio-sec">
        <label class="i484-studio-label">見出し書体（Display）</label>
        <select v-model="displayFont" class="i484-studio-select">
          <option v-for="c in GOOGLE_FONT_CHOICES" :key="'d'+c.label" :value="c.value">{{ c.label }}</option>
        </select>

        <label class="i484-studio-label" style="margin-top: 10px;">本文書体（Sans）</label>
        <select v-model="sansFont" class="i484-studio-select">
          <option v-for="c in GOOGLE_FONT_CHOICES" :key="'s'+c.label" :value="c.value">{{ c.label }}</option>
        </select>

        <label class="i484-studio-label" style="margin-top: 10px;">コード・数値（Mono）</label>
        <select v-model="monoFont" class="i484-studio-select">
          <option v-for="c in MONO_CHOICES" :key="'m'+c.label" :value="c.value">{{ c.label }}</option>
        </select>
      </section>

      <section v-if="localFonts.length > 0" class="i484-studio-sec">
        <div class="i484-studio-label">この Mac のローカルフォント（{{ localFonts.length }} 件）</div>
        <input
          v-model="localSearch"
          type="text"
          class="i484-studio-input"
          placeholder="書体名で絞り込み（例: Hiragino, Yu, Tsuku）"
        />
        <div class="i484-local-list">
          <div v-for="font in filteredLocalFonts" :key="font" class="i484-local-row">
            <span class="i484-local-name" :style="{ fontFamily: `'${font}', sans-serif` }">{{ font }}</span>
            <span class="i484-local-actions">
              <button type="button" @click="selectLocalFont('display', font)">見出し</button>
              <button type="button" @click="selectLocalFont('sans', font)">本文</button>
            </span>
          </div>
        </div>
      </section>

      <section class="i484-studio-sec">
        <div class="i484-studio-label">日本語組版</div>
        <label class="i484-studio-check">
          <input v-model="paltEnabled" type="checkbox" />
          <span>約物・仮名のプロポーショナル詰め（<code>palt</code>）</span>
        </label>
        <div class="i484-studio-range">
          <span>本文サイズ倍率：{{ Math.round(textScale * 100) }}%</span>
          <input v-model.number="textScale" type="range" min="0.85" max="1.2" step="0.05" />
        </div>
      </section>
    </div>

    <footer class="i484-studio-foot">
      <div v-if="statusMsg" class="i484-studio-status">{{ statusMsg }}</div>
      <div class="i484-studio-actions">
        <button type="button" class="i484-btn-ghost" @click="resetPreview">リセット</button>
        <button
          type="button"
          class="i484-btn-primary"
          :disabled="!canSave || saving"
          @click="saveToDeck"
        >
          {{ canSave ? 'style.css に保存' : 'dev 起動時のみ保存可' }}
        </button>
      </div>
    </footer>
  </aside>
</template>

<style scoped>
.i484-studio-drawer {
  position: fixed;
  top: 14px;
  right: 14px;
  bottom: 14px;
  width: 348px;
  background: rgba(20, 20, 19, 0.96);
  color: #f2f1ec;
  border: 1px solid rgba(242, 241, 236, 0.18);
  border-radius: 4px;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  font-family: "Hiragino Kaku Gothic ProN", "IBM Plex Sans JP", sans-serif;
  font-size: 13px;
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.42);
  backdrop-filter: blur(10px);
}

.i484-studio-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(242, 241, 236, 0.14);
}

.i484-studio-title {
  font-weight: 700;
  font-size: 14px;
}

.i484-studio-sub {
  font-size: 11px;
  color: #9e9d96;
  margin-top: 2px;
}

.i484-studio-close {
  background: transparent;
  border: 1px solid rgba(242, 241, 236, 0.2);
  color: #f2f1ec;
  width: 28px;
  height: 28px;
  border-radius: 3px;
  cursor: pointer;
}

.i484-studio-body {
  flex: 1 1 auto;
  overflow-y: auto;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.i484-studio-sec {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.i484-studio-label {
  font-size: 11px;
  font-weight: 600;
  color: #b8afa3;
  letter-spacing: 0.04em;
}

.i484-preset-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.i484-preset-btn {
  text-align: left;
  background: #1e1e1c;
  border: 1px solid rgba(242, 241, 236, 0.14);
  color: #f2f1ec;
  padding: 8px 10px;
  border-radius: 3px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.i484-preset-btn:hover {
  border-color: rgba(242, 241, 236, 0.45);
}

.i484-preset-name {
  font-weight: 600;
  font-size: 12.5px;
}

.i484-preset-note {
  font-size: 11px;
  color: #9e9d96;
}

.i484-studio-select,
.i484-studio-input {
  width: 100%;
  background: #1e1e1c;
  color: #f2f1ec;
  border: 1px solid rgba(242, 241, 236, 0.2);
  border-radius: 3px;
  padding: 7px 9px;
  font-size: 12px;
}

.i484-local-list {
  max-height: 150px;
  overflow-y: auto;
  border: 1px solid rgba(242, 241, 236, 0.14);
  border-radius: 3px;
  background: #161614;
}

.i484-local-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 8px;
  border-bottom: 1px solid rgba(242, 241, 236, 0.08);
}

.i484-local-name {
  font-size: 12px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.i484-local-actions {
  display: inline-flex;
  gap: 4px;
  flex-shrink: 0;
}

.i484-local-actions button {
  background: #272724;
  border: 1px solid rgba(242, 241, 236, 0.2);
  color: #f2f1ec;
  font-size: 10.5px;
  padding: 2px 6px;
  border-radius: 2px;
  cursor: pointer;
}

.i484-studio-check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  cursor: pointer;
}

.i484-studio-range {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 12px;
  margin-top: 6px;
}

.i484-studio-foot {
  padding: 12px 16px;
  border-top: 1px solid rgba(242, 241, 236, 0.14);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.i484-studio-status {
  font-size: 11px;
  color: #b8afa3;
}

.i484-studio-actions {
  display: grid;
  grid-template-columns: 0.7fr 1.3fr;
  gap: 8px;
}

.i484-btn-ghost {
  background: transparent;
  border: 1px solid rgba(242, 241, 236, 0.25);
  color: #f2f1ec;
  padding: 8px 10px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 12px;
}

.i484-btn-primary {
  background: #f2f1ec;
  color: #141413;
  border: none;
  padding: 8px 10px;
  border-radius: 3px;
  font-weight: 700;
  cursor: pointer;
  font-size: 12px;
}

.i484-btn-primary:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
