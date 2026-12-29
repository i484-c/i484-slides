#!/usr/bin/env node
/**
 * Lightweight static audit for i484-slides house theme.
 *
 * Checks:
 * 1. Banned decorative ALL-CAPS English kickers/labels in templates
 * 2. House default palette + WCAG contrast (light/dark + 12 pigment inks)
 * 3. Banned decorative gradients / glass effects in theme and templates
 * 4. Old motion names / strong bounce (>0.14 overshoot) in theme and templates
 * 5. Self-hosted house fonts present and no external font loading in templates
 */

import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const ROOT = path.resolve(import.meta.dirname, '..')
const issues = []
const warnings = []
const notes = []

function fail(message) {
  issues.push(message)
}

function warn(message) {
  warnings.push(message)
}

async function read(rel) {
  return fs.readFile(path.join(ROOT, rel), 'utf8')
}

async function exists(rel) {
  try {
    await fs.access(path.join(ROOT, rel))
    return true
  } catch {
    return false
  }
}

async function listFiles(dir, exts, skipDirs = new Set(['node_modules', '.git', 'dist', '.qa-output', 'assets', 'decks'])) {
  const out = []
  async function walk(abs, rel) {
    const entries = await fs.readdir(abs, { withFileTypes: true })
    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (skipDirs.has(entry.name)) continue
        await walk(path.join(abs, entry.name), path.join(rel, entry.name))
      } else if (exts.some((ext) => entry.name.endsWith(ext))) {
        out.push(path.join(rel, entry.name).split(path.sep).join('/'))
      }
    }
  }
  await walk(path.join(ROOT, dir), dir)
  return out
}

function parseHex(hex) {
  const clean = hex.trim().replace('#', '')
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean
  if (!/^[0-9a-f]{6}$/i.test(full)) return null
  const n = Number.parseInt(full, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function srgbToLin(v) {
  const c = v / 255
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

function luminance(hex) {
  const rgb = parseHex(hex)
  if (!rgb) return null
  const [r, g, b] = rgb.map(srgbToLin)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
  const la = luminance(a)
  const lb = luminance(b)
  if (la == null || lb == null) return null
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

async function discoverTemplates() {
  const entries = await fs.readdir(path.join(ROOT, 'template'), { withFileTypes: true })
  const out = []
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const rel = `template/${entry.name}/slides.md`
    if (await exists(rel)) out.push(rel)
  }
  return out.sort()
}

async function auditTemplates() {
  const templates = await discoverTemplates()
  const allCapsKicker = /(?:^|\s|["'`])[0-9]{0,2}\s*[\/\-]?\s*[A-Z][A-Z0-9&().'/ -]{2,}(?:\s|$|["'`])/u
  const asciiKicker = /^[\x20-\x7E]+$/

  for (const file of templates) {
    const content = await read(file)
    const lines = content.split('\n')
    lines.forEach((line, idx) => {
      const lineNo = idx + 1
      const kickerMatch = line.match(/^\s*kicker:\s*(.+?)\s*$/)
      const titleMatch = line.match(/^\s*title:\s*(.+?)\s*$/)
      const spanMatch = line.match(/class="i484-kicker"[^>]*>([^<]+)</)
      const labelMatch = line.match(/<MetricCard[^>]*\blabel="([^"]+)"/)
      const badgeMatch = line.match(/badge:\s*'([^']+)'/) || line.match(/badge:\s*"([^"]+)"/)
      const tagMatch = line.match(/<CameraNode[^>]*\btag="([^"]+)"/)

      if (titleMatch?.[1]) {
        const cleanTitle = titleMatch[1].trim().replace(/^["']|["']$/g, '')
        if (/[。！!]$/.test(cleanTitle)) {
          warn(`${file}:${lineNo} ad-copy / sentence-ending title: "${cleanTitle}" (prefer concise factual noun phrase)`)
        }
      }

      const candidates = [
        ['kicker', kickerMatch?.[1]],
        ['i484-kicker', spanMatch?.[1]],
        ['MetricCard label', labelMatch?.[1]],
        ['FocusList badge', badgeMatch?.[1]],
        ['CameraNode tag', tagMatch?.[1]],
      ].filter(([, value]) => value)

      for (const [kind, value] of candidates) {
        const trimmed = value.trim()
        if (asciiKicker.test(trimmed) && allCapsKicker.test(trimmed) && /[A-Z]{2,}/.test(trimmed)) {
          fail(`${file}:${lineNo} decorative ALL-CAPS English ${kind}: "${trimmed}"`)
        }
      }
    })

    if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(content)) {
      fail(`${file} loads external Google Fonts; use self-hosted house fonts or local overrides`)
    }
    if (/^\s*fonts:\s*$/m.test(content)) {
      fail(`${file} still has a frontmatter fonts block; house fonts are self-hosted in theme/styles/fonts.css`)
    }
  }
  notes.push(`audited ${templates.length} template decks (${templates.map((t) => t.split('/')[1]).join(', ')})`)
}

async function auditPalette() {
  const tokens = await read('theme/styles/tokens.css')
  const rootBlock = tokens.match(/:root\s*\{([\s\S]*?)\n\}/)?.[1] ?? ''
  const darkBlock = tokens.match(/html\.dark\s*\{([\s\S]*?)\n\}/)?.[1] ?? ''

  const readVar = (block, name) => {
    const m = block.match(new RegExp(`${name.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}:\\s*([^;]+);`))
    return m ? m[1].trim().toLowerCase() : null
  }

  const expectedLight = {
    '--slide-bg': '#ffffff',
    '--slide-surface': '#ffffff',
    '--slide-surface-subtle': '#f7f7f7',
    '--slide-fg': '#121212',
    '--slide-fg-muted': '#595959',
    '--slide-border': '#e5e5e5',
    '--slide-border-strong': '#d4d4d4',
    '--slide-accent': '#121212',
    '--slide-accent-contrast': '#ffffff',
  }
  for (const [name, expected] of Object.entries(expectedLight)) {
    const actual = readVar(rootBlock, name)
    if (actual !== expected) {
      fail(`tokens.css light default ${name} is ${actual ?? 'missing'}, expected ${expected}`)
    }
  }

  const expectedDark = {
    '--slide-bg': '#121212',
    '--slide-fg': '#f5f5f5',
    '--slide-accent': '#f5f5f5',
    '--slide-accent-contrast': '#121212',
    '--slide-border': '#2e2e2e',
    '--slide-border-strong': '#444444',
  }
  for (const [name, expected] of Object.entries(expectedDark)) {
    const actual = readVar(darkBlock, name)
    if (actual !== expected) {
      fail(`tokens.css dark default ${name} is ${actual ?? 'missing'}, expected ${expected}`)
    }
  }

  const contrastChecks = [
    ['light fg/bg', expectedLight['--slide-fg'], expectedLight['--slide-bg']],
    ['light fg-muted/bg', expectedLight['--slide-fg-muted'], expectedLight['--slide-bg']],
    ['light fg-muted/subtle', expectedLight['--slide-fg-muted'], expectedLight['--slide-surface-subtle']],
    ['light accent/bg', expectedLight['--slide-accent'], expectedLight['--slide-bg']],
    ['dark fg/bg', expectedDark['--slide-fg'], expectedDark['--slide-bg']],
  ]
  for (const [label, a, b] of contrastChecks) {
    const ratio = contrast(a, b)
    if (ratio == null || ratio < 4.5) {
      fail(`contrast ${label} is ${ratio?.toFixed(2) ?? 'invalid'} < 4.5`)
    }
  }

  const expectedPigments = {
    shu: ['#c23b2b', '#ffffff'],
    koubai: ['#d13267', '#ffffff'],
    kaki: ['#b8542c', '#ffffff'],
    oudo: ['#d6941e', '#161616'],
    kihada: ['#dfdf24', '#161616'],
    wakakusa: ['#537d25', '#ffffff'],
    fukamidori: ['#22734e', '#ffffff'],
    seiji: ['#1f7578', '#ffffff'],
    asagi: ['#2c749e', '#ffffff'],
    ai: ['#255091', '#ffffff'],
    fujizumi: ['#5f518a', '#ffffff'],
    haicha: ['#6b6054', '#ffffff'],
  }
  let pigmentCount = 0
  for (const [name, [hex, ink]] of Object.entries(expectedPigments)) {
    const actualHex = readVar(rootBlock, `--slide-pigment-${name}`)
    const actualInk = readVar(rootBlock, `--slide-pigment-${name}-ink`)
    if (actualHex !== hex) fail(`pigment --slide-pigment-${name} is ${actualHex ?? 'missing'}, expected ${hex}`)
    if (actualInk !== ink) fail(`pigment --slide-pigment-${name}-ink is ${actualInk ?? 'missing'}, expected ${ink}`)
    if (actualHex) {
      pigmentCount += 1
      const ratio = contrast(actualHex, ink)
      if (ratio == null || ratio < 4.5) {
        fail(`pigment ${name} ink contrast is ${ratio?.toFixed(2) ?? 'invalid'} < 4.5`)
      }
    }
  }
  if (pigmentCount !== 12) fail(`expected 12 pigment tokens, found ${pigmentCount}`)
  notes.push('audited house light/dark palette, WCAG contrast, and 12 pigment ink pairs')
}

async function auditThemeSurface() {
  const files = [
    ...(await listFiles('theme', ['.css', '.vue', '.ts'])),
    ...(await listFiles('template', ['.css', '.md'])),
  ]
  const bannedGradient = /(?:linear|radial|conic)-gradient\s*\(/i
  const bannedGlass = /backdrop-filter\s*:|filter\s*:\s*blur\s*\(/i
  const bannedOldNames = /スポンっ|むにっ|ぷるん|ぷるん|きゅぽん|ポロロン|SpringPlayground/i
  const oldEase = /cubic-bezier\(\s*0\.22\s*,\s*1\s*,\s*0\.36\s*,\s*1\s*\)/i

  for (const file of files) {
    const content = await read(file)
    const lines = content.split('\n')
    lines.forEach((line, idx) => {
      if (bannedGradient.test(line)) fail(`${file}:${idx + 1} banned decorative gradient`)
      if (bannedGlass.test(line)) fail(`${file}:${idx + 1} banned glass/blur effect`)
      if (bannedOldNames.test(line)) fail(`${file}:${idx + 1} old motion vocabulary name`)
      if (oldEase.test(line)) fail(`${file}:${idx + 1} old motion easing cubic-bezier(0.22, 1, 0.36, 1)`)

      const cbs = line.matchAll(/cubic-bezier\(([^)]+)\)/gi)
      for (const match of cbs) {
        const nums = match[1].split(',').map((v) => Number.parseFloat(v.trim()))
        if (nums.length === 4 && nums.every(Number.isFinite)) {
          const overshoot = Math.max(nums[1] - 1, nums[3] - 1)
          if (overshoot > 0.14 + 1e-9) {
            fail(`${file}:${idx + 1} strong bounce overshoot ${overshoot.toFixed(2)} > 0.14 in ${match[0]}`)
          }
        }
      }
    })
  }

  const tokens = await read('theme/styles/tokens.css')
  const motionChecks = [
    ['--slide-ease-glide', 'cubic-bezier(0.2, 0.9, 0.3, 1)'],
    ['--slide-ease-guni', 'cubic-bezier(0.2, 0, 0.2, 1)'],
    ['--slide-ease-kachi', 'cubic-bezier(0.2, 0, 0.2, 1)'],
    ['--slide-stagger', '30ms'],
  ]
  for (const [name, expected] of motionChecks) {
    const re = new RegExp(`${name}:\\s*([^;]+);`)
    const actual = tokens.match(re)?.[1]?.trim().toLowerCase()
    if (actual !== expected) {
      fail(`tokens.css ${name} is ${actual ?? 'missing'}, expected ${expected}`)
    }
  }
  for (const name of ['--slide-ease-suton', '--slide-ease-koro', '--slide-duration-press', '--slide-duration-settle']) {
    if (!tokens.includes(`${name}:`)) fail(`tokens.css missing motion token ${name}`)
  }
  notes.push(`audited ${files.length} theme/template files for gradients, glass, old motion names, and strong bounce`)
}

async function auditFonts() {
  const required = [
    'theme/styles/fonts.css',
    'theme/assets/fonts/README.md',
    'theme/assets/fonts/SourceHanSansJP-Heavy.woff2',
    'theme/assets/fonts/MPLUSRounded1c-Medium.woff2',
    'theme/assets/fonts/MPLUSRounded1c-Bold.woff2',
  ]
  for (const file of required) {
    if (!(await exists(file))) fail(`missing self-hosted font asset: ${file}`)
  }
  const fontsCss = await read('theme/styles/fonts.css')
  if (!/@font-face/.test(fontsCss)) fail('theme/styles/fonts.css has no @font-face rules')
  if (!/Source Han Sans JP Heavy/.test(fontsCss) || !/M PLUS Rounded 1c/.test(fontsCss)) {
    fail('theme/styles/fonts.css must declare Source Han Sans JP Heavy and M PLUS Rounded 1c')
  }
  const tokens = await read('theme/styles/tokens.css')
  if (!/--slide-font-display:\s*"Source Han Sans JP Heavy"/.test(tokens)) {
    fail('tokens.css --slide-font-display must use Source Han Sans JP Heavy')
  }
  if (!/--slide-font-mono:\s*"M PLUS Rounded 1c"/.test(tokens)) {
    fail('tokens.css --slide-font-mono must use M PLUS Rounded 1c')
  }
  if (!/--slide-font-variant-numeric:\s*tabular-nums/.test(tokens)) {
    fail('tokens.css must set --slide-font-variant-numeric: tabular-nums')
  }
  notes.push('audited self-hosted house fonts and @font-face wiring')
}

async function main() {
  await auditTemplates()
  await auditPalette()
  await auditThemeSurface()
  await auditFonts()

  if (issues.length > 0) {
    console.error(`[audit-slides] FAILED with ${issues.length} issue(s):`)
    for (const issue of issues) console.error(`  - ${issue}`)
    process.exit(1)
  }

  console.log('[audit-slides] PASS')
  for (const note of notes) console.log(`  - ${note}`)
  if (warnings.length > 0) {
    console.log(`[audit-slides] WARNINGS (${warnings.length}):`)
    for (const w of warnings) console.log(`  ! ${w}`)
  }
}

main().catch((err) => {
  console.error('[audit-slides] Error:', err)
  process.exit(1)
})
