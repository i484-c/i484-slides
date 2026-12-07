#!/usr/bin/env node
/**
 * Playwright Overflow & Visual QA Script for i484-slides
 *
 * Launches a temporary Slidev server (or connects to --url), visits every slide
 * at 1280x720, waits for web fonts, checks for horizontal/vertical overflow and
 * bounding-box clipping, and saves per-slide PNG screenshots + report.json.
 */

import { spawn } from 'node:child_process'
import fs from 'node:fs/promises'
import net from 'node:net'
import path from 'node:path'
import process from 'node:process'
import { chromium } from 'playwright-chromium'

function parseArgs(argv) {
  const args = {
    entry: 'template/presentation/slides.md',
    out: '.qa-output',
    url: '',
    port: 0,
    waitMs: 450,
    tolerance: 3,
    dark: false,
  }

  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i]
    const next = argv[i + 1]
    if (key === '--entry' && next) {
      args.entry = next
      i += 1
    } else if (key === '--out' && next) {
      args.out = next
      i += 1
    } else if (key === '--url' && next) {
      args.url = next.replace(/\/$/, '')
      i += 1
    } else if (key === '--port' && next) {
      args.port = Number(next)
      i += 1
    } else if (key === '--wait' && next) {
      args.waitMs = Number(next)
      i += 1
    } else if (key === '--tolerance' && next) {
      args.tolerance = Number(next)
      i += 1
    } else if (key === '--dark') {
      args.dark = true
    }
  }
  return args
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer()
    server.unref()
    server.on('error', reject)
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      const port = typeof addr === 'object' && addr ? addr.port : 3045
      server.close(() => resolve(port))
    })
  })
}

async function waitForServer(urls, { timeoutMs = 60000, getExitInfo, getLogs } = {}) {
  const candidates = Array.isArray(urls) ? urls : [urls]
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    const exitInfo = getExitInfo?.()
    if (exitInfo) {
      const logs = getLogs?.() || ''
      throw new Error(`Slidev dev server exited early (${exitInfo})${logs ? `\n${logs}` : ''}`)
    }
    for (const candidate of candidates) {
      try {
        const res = await fetch(candidate)
        if (res.ok) return candidate
      } catch {
        // Server not ready yet on this candidate
      }
    }
    await new Promise((r) => setTimeout(r, 400))
  }
  const logs = getLogs?.() || ''
  throw new Error(
    `Timed out waiting for Slidev dev server at ${candidates.join(', ')}${logs ? `\n${logs}` : ''}`
  )
}

async function detectSlideCount(page, baseUrl) {
  await page.goto(`${baseUrl}/overview`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(700)

  const count = await page.evaluate(() => {
    const cards = document.querySelectorAll('.slides-overview .slide-container, [data-slide-no]')
    if (cards.length > 0) return cards.length
    const links = Array.from(document.querySelectorAll('a[href]'))
      .map((a) => a.getAttribute('href') || '')
      .filter((href) => /^\/\d+$/.test(href))
    return links.length
  })

  if (count > 0) return count

  // Fallback: inspect footer "01 / NN" on slide 1
  await page.goto(`${baseUrl}/1`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  const fallback = await page.evaluate(() => {
    const text = document.body.innerText
    const match = text.match(/\b\d{1,2}\s*\/\s*(\d{1,3})\b/)
    return match ? Number(match[1]) : 1
  })
  return fallback
}

async function inspectCurrentSlide(page, tolerance) {
  return page.evaluate((tol) => {
    const layouts = Array.from(document.querySelectorAll('.slidev-layout'))
    const layout = layouts.find((el) => {
      const r = el.getBoundingClientRect()
      const s = window.getComputedStyle(el)
      return r.width > 100 && r.height > 100 && s.display !== 'none' && s.visibility !== 'hidden'
    })
    if (!layout) {
      return { ok: false, issues: ['No visible .slidev-layout element found on slide'] }
    }

    const issues = []
    const layoutRect = layout.getBoundingClientRect()

    // 1. Check .slidev-layout scroll overflow
    const layoutOverflowY = Math.round(layout.scrollHeight - layout.clientHeight)
    const layoutOverflowX = Math.round(layout.scrollWidth - layout.clientWidth)
    if (layoutOverflowY > tol) {
      issues.push(`.slidev-layout vertical overflow by ${layoutOverflowY}px`)
    }
    if (layoutOverflowX > tol) {
      issues.push(`.slidev-layout horizontal overflow by ${layoutOverflowX}px`)
    }

    // 2. Check .i484-frame-body overflow (skip camera canvas which intentionally pans)
    const isCameraSlide = layout.classList.contains('i484-camera-canvas')
    const body = layout.querySelector('.i484-frame-body')
    if (body && !isCameraSlide) {
      const bodyOverflowY = Math.round(body.scrollHeight - body.clientHeight)
      const bodyOverflowX = Math.round(body.scrollWidth - body.clientWidth)
      if (bodyOverflowY > tol) {
        issues.push(`.i484-frame-body vertical overflow by ${bodyOverflowY}px`)
      }
      if (bodyOverflowX > tol) {
        issues.push(`.i484-frame-body horizontal overflow by ${bodyOverflowX}px`)
      }
    }

    // 3. Check footer overlap or clipping
    const footer = layout.querySelector('.i484-frame-footer')
    if (footer) {
      const fRect = footer.getBoundingClientRect()
      if (fRect.bottom > layoutRect.bottom + tol) {
        issues.push(`Footer clipped below slide bottom by ${Math.round(fRect.bottom - layoutRect.bottom)}px`)
      }
    }

    // 4. Check visible leaf/block elements against slide bounds (skip camera world internals)
    if (!isCameraSlide) {
      const candidates = layout.querySelectorAll('h1, h2, h3, p, li, table, pre, article, aside, img')
      for (const el of candidates) {
        if (el.closest('.i484-camera-stage') || el.closest('.i484-camera-clicks') || el.closest('.i484-focus-clicks')) {
          continue
        }
        const style = window.getComputedStyle(el)
        if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) {
          continue
        }
        const r = el.getBoundingClientRect()
        if (r.width === 0 || r.height === 0) continue

        const overBottom = Math.round(r.bottom - layoutRect.bottom)
        const overRight = Math.round(r.right - layoutRect.right)
        const overTop = Math.round(layoutRect.top - r.top)
        const overLeft = Math.round(layoutRect.left - r.left)

        if (overBottom > tol || overRight > tol || overTop > tol || overLeft > tol) {
          const snippet = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 32)
          issues.push(
            `<${el.tagName.toLowerCase()}> "${snippet}" exceeds slide frame (top:${overTop}, right:${overRight}, bottom:${overBottom}, left:${overLeft})`,
          )
        }
      }
    }

    return {
      ok: issues.length === 0,
      issues: Array.from(new Set(issues)),
      dimensions: {
        width: Math.round(layoutRect.width),
        height: Math.round(layoutRect.height),
      },
    }
  }, tolerance)
}

async function inspectArtSlots(page) {
  // 1. Contrast check on screen mode
  const screenCheck = await page.evaluate(() => {
    const slots = Array.from(document.querySelectorAll('.slidev-layout .i484-art-slot')).filter((el) => {
      const r = el.getBoundingClientRect()
      const s = window.getComputedStyle(el)
      return r.width > 10 && r.height > 10 && s.display !== 'none' && el.querySelector('svg')
    })
    if (slots.length === 0) return null

    const resolveRgb = (cssVal) => {
      const c = document.createElement('canvas')
      c.width = c.height = 1
      const ctx = c.getContext('2d')
      ctx.fillStyle = cssVal
      ctx.fillRect(0, 0, 1, 1)
      return [...ctx.getImageData(0, 0, 1, 1).data.slice(0, 3)]
    }
    const srgbToLin = (v) => { const c = v / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
    const rgbToL = ([r, g, b]) => {
      const rl = srgbToLin(r), gl = srgbToLin(g), bl = srgbToLin(b)
      const l = Math.cbrt(0.4122214708 * rl + 0.5363325363 * gl + 0.0514459929 * bl)
      const m = Math.cbrt(0.2119034982 * rl + 0.6806995451 * gl + 0.1073969566 * bl)
      const s = Math.cbrt(0.0883024619 * rl + 0.2817188376 * gl + 0.6299787005 * bl)
      return 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
    }

    const issues = []
    const slotsSummary = []
    for (const slot of slots) {
      const cs = window.getComputedStyle(slot)
      const bgVal = cs.getPropertyValue('--art-bg').trim() || cs.backgroundColor || '#ffffff'
      const bgL = rgbToL(resolveRgb(bgVal))
      const deltas = {}
      for (const tok of ['--art-1', '--art-2', '--art-3', '--art-4', '--art-5']) {
        const val = cs.getPropertyValue(tok).trim()
        if (!val) continue
        const dL = Math.abs(rgbToL(resolveRgb(val)) - bgL)
        deltas[tok] = Number(dL.toFixed(3))
        if (dL < 0.1) {
          issues.push(`ArtSlot contrast ${tok} vs --art-bg ΔL=${dL.toFixed(3)} < 0.10`)
        }
      }
      slotsSummary.push({ bgL: Number(bgL.toFixed(3)), deltas })
    }
    return { slotCount: slots.length, issues, slots: slotsSummary }
  })
  if (!screenCheck) return null

  // 2. Print media flattening verification
  await page.emulateMedia({ media: 'print' })
  const printIssues = await page.evaluate(() => {
    const errs = []
    const slots = Array.from(document.querySelectorAll('.slidev-layout .i484-art-slot')).filter((el) => el.querySelector('svg'))
    for (const slot of slots) {
      for (const g of slot.querySelectorAll('.art-grain')) {
        if (window.getComputedStyle(g).display !== 'none') {
          errs.push('ArtSlot .art-grain is not display:none under @media print')
        }
      }
      for (const layer of slot.querySelectorAll('[data-group], [data-depth]')) {
        if (window.getComputedStyle(layer).opacity !== '1') {
          errs.push('ArtSlot [data-group]/[data-depth] opacity is not flattened to 1 under @media print')
        }
      }
    }
    return errs
  })
  await page.emulateMedia({ media: 'screen' })

  return {
    slotCount: screenCheck.slotCount,
    slots: screenCheck.slots,
    printFlattenedOk: printIssues.length === 0,
    issues: [...screenCheck.issues, ...printIssues],
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const entryAbs = path.resolve(process.cwd(), args.entry)
  const outAbs = path.resolve(process.cwd(), args.out)
  await fs.mkdir(outAbs, { recursive: true })

  let baseUrl = args.url
  let serverProc = null
  let stopping = false

  try {
    if (!baseUrl) {
      const port = args.port || (await getFreePort())
      const candidates = [
        `http://localhost:${port}`,
        `http://127.0.0.1:${port}`,
        `http://[::1]:${port}`,
      ]
      baseUrl = candidates[0]
      const repoRoot = path.resolve(import.meta.dirname, '..')
      const slidevBin = path.resolve(repoRoot, process.platform === 'win32' ? 'node_modules/.bin/slidev.cmd' : 'node_modules/.bin/slidev')
      serverProc = spawn(slidevBin, [entryAbs, '--port', String(port)], {
        cwd: repoRoot,
        stdio: ['ignore', 'pipe', 'pipe'],
        env: { ...process.env, CI: '1' },
      })

      let stdoutBuf = ''
      let stderrBuf = ''
      let exitInfo = null
      serverProc.stdout.on('data', (chunk) => {
        stdoutBuf += chunk.toString()
      })
      serverProc.stderr.on('data', (chunk) => {
        stderrBuf += chunk.toString()
      })
      serverProc.on('exit', (code, signal) => {
        if (!stopping) {
          exitInfo = signal ? `signal ${signal}` : `code ${code}`
          if (code && code !== 0) {
            console.error(`[qa-overflow] Slidev server exited early (${exitInfo}):\n${stderrBuf}`)
          }
        }
      })

      console.log(`[qa-overflow] Starting Slidev for ${args.entry} on ${baseUrl}...`)
      baseUrl = await waitForServer(candidates, {
        getExitInfo: () => exitInfo,
        getLogs: () => [stdoutBuf.trim(), stderrBuf.trim()].filter(Boolean).join('\n--- stderr ---\n').slice(-2000),
      })
    }

    const browser = await chromium.launch({ headless: true })
    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      deviceScaleFactor: 1,
      colorScheme: args.dark ? 'dark' : 'light',
    })
    const page = await context.newPage()

    const totalSlides = await detectSlideCount(page, baseUrl)
    console.log(`[qa-overflow] Detected ${totalSlides} slides. Running checks...`)

    const results = []
    let failedSlides = 0

    for (let slideNo = 1; slideNo <= totalSlides; slideNo += 1) {
      // Append ?clicks=99 to inspect the fully revealed slide state
      await page.goto(`${baseUrl}/${slideNo}?clicks=99`, { waitUntil: 'networkidle' })
      await page.evaluate(async () => {
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready
        }
      })
      await page.waitForTimeout(args.waitMs)

      const inspection = await inspectCurrentSlide(page, args.tolerance)
      const artChecks = await inspectArtSlots(page)
      if (artChecks && artChecks.issues.length > 0) {
        inspection.ok = false
        inspection.issues.push(...artChecks.issues)
      }
      const shotName = `slide-${String(slideNo).padStart(2, '0')}.png`
      const shotPath = path.join(outAbs, shotName)
      await page.screenshot({ path: shotPath, fullPage: false })

      results.push({
        slide: slideNo,
        screenshot: shotName,
        ...inspection,
        ...(artChecks ? { artChecks } : {}),
      })

      if (!inspection.ok) {
        failedSlides += 1
        console.error(`  [FAIL] Slide ${slideNo}:`)
        for (const issue of inspection.issues) {
          console.error(`         - ${issue}`)
        }
      } else {
        console.log(`  [PASS] Slide ${slideNo} (${inspection.dimensions.width}x${inspection.dimensions.height}) -> ${shotName}`)
      }
    }

    await browser.close()

    const report = {
      entry: args.entry,
      totalSlides,
      failedSlides,
      passed: failedSlides === 0,
      generatedAt: new Date().toISOString(),
      results,
    }
    const reportPath = path.join(outAbs, 'report.json')
    await fs.writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8')

    console.log(`\n[qa-overflow] Summary: ${totalSlides - failedSlides}/${totalSlides} passed. Report: ${reportPath}`)
    if (failedSlides > 0) {
      process.exitCode = 1
    }
  } finally {
    if (serverProc && !serverProc.killed) {
      stopping = true
      serverProc.kill('SIGTERM')
    }
  }
}

main().catch((err) => {
  console.error('[qa-overflow] Error:', err)
  process.exit(1)
})
