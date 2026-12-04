#!/usr/bin/env node
/**
 * PDF Export Wrapper for i484-slides
 *
 * Wraps `slidev export` with reliable timeouts, font wait, and output verification.
 */

import { spawn } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

function parseArgs(argv) {
  const args = {
    entry: 'template/handout/slides.md',
    out: 'dist/slides.pdf',
    mode: 'handout',
    withClicks: false,
    dark: false,
    timeout: 90000,
    wait: 1200,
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
    } else if (key === '--mode' && next) {
      args.mode = next
      i += 1
    } else if (key === '--with-clicks') {
      args.withClicks = true
    } else if (key === '--dark') {
      args.dark = true
    } else if (key === '--timeout' && next) {
      args.timeout = Number(next)
      i += 1
    } else if (key === '--wait' && next) {
      args.wait = Number(next)
      i += 1
    }
  }
  return args
}

function runCommand(cmd, cmdArgs) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, cmdArgs, {
      cwd: process.cwd(),
      stdio: 'inherit',
      env: { ...process.env },
    })
    child.on('error', reject)
    child.on('close', (code) => {
      if (code === 0) resolve()
      else reject(new Error(`${cmd} exited with status ${code}`))
    })
  })
}

async function inspectPdf(pdfPath) {
  const buf = await fs.readFile(pdfPath)
  const header = buf.subarray(0, 5).toString('ascii')
  if (header !== '%PDF-') {
    return { valid: false, pages: 0 }
  }

  // Try pdf-lib if installed (Slidev bundles it transitively)
  try {
    const { PDFDocument } = await import('pdf-lib')
    const doc = await PDFDocument.load(buf, { ignoreEncryption: true })
    return { valid: true, pages: doc.getPageCount() }
  } catch {
    // Fallback to raw PDF dictionary scan
    const text = buf.toString('latin1')
    const pageMatches = text.match(/\/Type\s*\/Page\b/g)
    if (pageMatches && pageMatches.length > 0) {
      return { valid: true, pages: pageMatches.length }
    }
    const countMatch = text.match(/\/Count\s+(\d+)/)
    return { valid: true, pages: countMatch ? Number(countMatch[1]) : 0 }
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2))
  const entryAbs = path.resolve(process.cwd(), args.entry)
  const outAbs = path.resolve(process.cwd(), args.out)
  await fs.mkdir(path.dirname(outAbs), { recursive: true })

  const repoRoot = path.resolve(import.meta.dirname, '..')
  const slidevBin = path.resolve(repoRoot, process.platform === 'win32' ? 'node_modules/.bin/slidev.cmd' : 'node_modules/.bin/slidev')
  const cliArgs = [
    'export',
    entryAbs,
    '--output',
    outAbs,
    '--timeout',
    String(args.timeout),
    '--wait',
    String(args.wait),
  ]

  if (args.withClicks) cliArgs.push('--with-clicks')
  if (args.dark) cliArgs.push('--dark')

  console.log(`[export-pdf] Exporting (${args.mode}) ${args.entry} -> ${args.out}`)
  await runCommand(slidevBin, cliArgs)

  const stat = await fs.stat(outAbs)
  const { valid, pages } = await inspectPdf(outAbs)
  const sizeKb = (stat.size / 1024).toFixed(1)

  if (!valid || stat.size < 1024) {
    throw new Error(`Exported PDF appears invalid (${sizeKb} KB, header valid=${valid}).`)
  }

  const pageNote = pages > 0 ? `${pages} pages, ` : ''
  console.log(`[export-pdf] Success: ${args.out} (${pageNote}${sizeKb} KB)`)
}

main().catch((err) => {
  console.error('[export-pdf] Error:', err)
  process.exit(1)
})
