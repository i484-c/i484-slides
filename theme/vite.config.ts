import { execFile } from 'node:child_process'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import { defineConfig, type Plugin } from 'vite'

const execFileAsync = promisify(execFile)

const IMPORT_START = '/* @i484-font-imports:start */'
const IMPORT_END = '/* @i484-font-imports:end */'
const STUDIO_START = '/* @i484-font-studio:start */'
const STUDIO_END = '/* @i484-font-studio:end */'

interface FontSavePayload {
  display: string
  sans: string
  mono: string
  displayWeight?: number
  sansWeight?: number
  googleFontsUrl?: string
  palt?: boolean
  scale?: number
  headingScale?: number
  bodyScale?: number
  monoScale?: number
}

let cachedLocalFonts: string[] | null = null

async function scanFontDirs(dirs: string[], found: Set<string>) {
  for (const dir of dirs) {
    if (!dir) continue
    try {
      const entries = await fs.readdir(dir)
      for (const name of entries) {
        if (/\.(otf|ttf|ttc|woff2?)$/i.test(name)) {
          found.add(name.replace(/\.[^.]+$/, ''))
        }
      }
    } catch {
      // Ignore inaccessible dirs
    }
  }
}

async function listLocalFonts(): Promise<string[]> {
  if (cachedLocalFonts) return cachedLocalFonts

  const found = new Set<string>()

  if (process.platform === 'darwin') {
    // macOS: atsutil gives exact CSS-usable font family names
    try {
      const { stdout } = await execFileAsync('atsutil', ['fonts', '-list'], {
        timeout: 4000,
        maxBuffer: 4 * 1024 * 1024,
      })
      const lines = stdout.split('\n')
      let inFamilies = false
      for (const raw of lines) {
        const line = raw.trim()
        if (line === 'System Families:') {
          inFamilies = true
          continue
        }
        if (line === 'System Fonts:') {
          break
        }
        if (inFamilies && line && !line.startsWith('.')) {
          found.add(line)
        }
      }
    } catch {
      // Fallback below
    }
    if (found.size === 0) {
      await scanFontDirs([path.join(os.homedir(), 'Library', 'Fonts'), '/Library/Fonts'], found)
    }
  } else if (process.platform === 'linux') {
    // Linux: fontconfig (fc-list)
    try {
      const { stdout } = await execFileAsync('fc-list', [':', 'family'], {
        timeout: 4000,
        maxBuffer: 4 * 1024 * 1024,
      })
      for (const raw of stdout.split('\n')) {
        for (const fam of raw.split(',')) {
          const clean = fam.trim()
          if (clean) found.add(clean)
        }
      }
    } catch {
      // Fallback below
    }
    if (found.size === 0) {
      await scanFontDirs([
        path.join(os.homedir(), '.local', 'share', 'fonts'),
        '/usr/local/share/fonts',
        '/usr/share/fonts',
      ], found)
    }
  } else if (process.platform === 'win32') {
    // Windows: user & system font folders
    const winDir = process.env.WINDIR || 'C:\\Windows'
    const localAppData = process.env.LOCALAPPDATA || ''
    await scanFontDirs([
      path.join(winDir, 'Fonts'),
      localAppData ? path.join(localAppData, 'Microsoft', 'Windows', 'Fonts') : '',
    ], found)
  }

  cachedLocalFonts = Array.from(found).sort((a, b) => a.localeCompare(b, 'ja'))
  return cachedLocalFonts
}

function sanitizeCssValue(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback
  const cleaned = value.replace(/[\r\n;{}]/g, '').trim()
  return cleaned || fallback
}

function sanitizeGoogleFontsUrl(value: unknown): string {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim()
  if (!trimmed.startsWith('https://fonts.googleapis.com/')) return ''
  return trimmed.replace(/["\r\n;{}]/g, '')
}

function readJsonBody(req: NodeJS.ReadableStream): Promise<FontSavePayload> {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += String(chunk)
    })
    req.on('end', () => {
      try {
        resolve(JSON.parse(raw || '{}') as FontSavePayload)
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

function upsertBlock(content: string, startMarker: string, endMarker: string, blockBody: string, position: 'top' | 'bottom'): string {
  const escapedStart = startMarker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const escapedEnd = endMarker.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const regex = new RegExp(`${escapedStart}[\\s\\S]*?${escapedEnd}\\n?`, 'm')
  const wrapped = blockBody.trim() ? `${startMarker}\n${blockBody.trim()}\n${endMarker}\n` : ''

  if (regex.test(content)) {
    return content.replace(regex, wrapped)
  }
  if (!wrapped) return content
  if (position === 'top') {
    return `${wrapped}\n${content}`
  }
  return `${content.trimEnd()}\n\n${wrapped}`
}

function i484FontStudioPlugin(): Plugin {
  return {
    name: 'i484-font-studio',
    configureServer(server) {
      server.middlewares.use('/__i484/fonts', async (req, res, next) => {
        const stylePath = path.resolve(server.config.root, 'style.css')

        if (req.method === 'GET') {
          try {
            const localFonts = await listLocalFonts()
            let styleExists = false
            try {
              await fs.access(stylePath)
              styleExists = true
            } catch {
              styleExists = false
            }
            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({
              ok: true,
              deckRoot: path.basename(server.config.root),
              styleExists,
              localFonts,
            }))
            return
          } catch (err) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ ok: false, error: String(err) }))
            return
          }
        }

        if (req.method === 'POST') {
          try {
            const payload = await readJsonBody(req)
            let currentCss = ''
            try {
              currentCss = await fs.readFile(stylePath, 'utf8')
            } catch {
              currentCss = '/* Deck style overrides */\n'
            }

            const safeGfUrl = sanitizeGoogleFontsUrl(payload.googleFontsUrl)
            const importLine = safeGfUrl
              ? `@import url("${safeGfUrl}");`
              : ''

            const clampScale = (v: unknown, min: number, max: number) =>
              typeof v === 'number' && Number.isFinite(v) ? Math.max(min, Math.min(max, v)) : 1

            const headingScale = clampScale(payload.headingScale, 0.75, 1.3)
            const bodyScale = clampScale(payload.bodyScale ?? payload.scale, 0.8, 1.25)
            const monoScale = clampScale(payload.monoScale, 0.8, 1.25)
            const paltRule = payload.palt
              ? '  font-feature-settings: "palt" 1;'
              : '  font-feature-settings: normal;'

            const displayWeight = typeof payload.displayWeight === 'number' ? Math.max(100, Math.min(900, Math.round(payload.displayWeight))) : 700
            const sansWeight = typeof payload.sansWeight === 'number' ? Math.max(100, Math.min(900, Math.round(payload.sansWeight))) : 400
            const safeDisplay = sanitizeCssValue(payload.display, 'sans-serif')
            const safeSans = sanitizeCssValue(payload.sans, 'sans-serif')
            const safeMono = sanitizeCssValue(payload.mono, 'monospace')

            const isSafeAccent = (v: unknown) =>
              typeof v === 'string' && (/^#[0-9a-f]{6}$/i.test(v.trim()) || /^var\(--slide-pigment-[a-z]+,\s*#[0-9a-f]{6}\)$/i.test(v.trim()))
            const isSafeHex = (v: unknown) =>
              typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v.trim())

            const accentLines = isSafeAccent(payload.accent)
              ? [
                  `  --slide-accent: ${String(payload.accent).trim()};`,
                  `  --slide-accent-soft: color-mix(in srgb, ${isSafeHex(payload.accentHex) ? String(payload.accentHex).trim() : 'var(--slide-accent)'} 8%, var(--slide-surface));`,
                  ...(isSafeHex(payload.accentContrast) ? [`  --slide-accent-contrast: ${String(payload.accentContrast).trim()};`] : []),
                ]
              : []

            const studioBlock = [
              ':root, html.dark {',
              `  --slide-font-display: ${safeDisplay};`,
              `  --slide-font-sans: ${safeSans};`,
              `  --slide-font-mono: ${safeMono};`,
              `  --slide-weight-display: ${displayWeight};`,
              `  --slide-weight-sans: ${sansWeight};`,
              `  --slide-text-h1: ${Math.round(48 * headingScale)}px;`,
              `  --slide-text-h2: ${Math.round(34 * headingScale)}px;`,
              `  --slide-text-h3: ${Math.round(25 * headingScale)}px;`,
              `  --slide-text-base: ${Math.round(22 * bodyScale)}px;`,
              `  --slide-text-sm: ${Math.round(17 * bodyScale)}px;`,
              `  --slide-text-xs: ${Math.round(14 * monoScale)}px;`,
              ...accentLines,
              '}',
              '.slidev-layout {',
              '  font-weight: var(--slide-weight-sans);',
              paltRule,
              '}',
              '.slidev-layout h1, .slidev-layout h2, .slidev-layout h3, .slidev-layout h4 {',
              '  font-weight: var(--slide-weight-display) !important;',
              '}',
              ...(headingScale !== 1 ? [`.slidev-layout h1, .slidev-layout h2, .slidev-layout h3, .slidev-layout h4 { zoom: ${headingScale}; }`] : []),
              ...(bodyScale !== 1 ? [`.slidev-layout p, .slidev-layout li, .slidev-layout td { zoom: ${bodyScale}; }`] : []),
              ...(monoScale !== 1 ? [`.slidev-layout pre, .slidev-layout :not(pre) > code, .slidev-layout .i484-mono, .slidev-layout .i484-frame-footer { zoom: ${monoScale}; }`] : []),
            ].join('\n')

            let nextCss = upsertBlock(currentCss, IMPORT_START, IMPORT_END, importLine, 'top')
            nextCss = upsertBlock(nextCss, STUDIO_START, STUDIO_END, studioBlock, 'bottom')

            await fs.writeFile(stylePath, nextCss, 'utf8')
            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ ok: true, savedTo: stylePath }))
            return
          } catch (err) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json; charset=utf-8')
            res.end(JSON.stringify({ ok: false, error: String(err) }))
            return
          }
        }

        next()
      })
    },
  }
}

export default defineConfig({
  plugins: [i484FontStudioPlugin()],
})
