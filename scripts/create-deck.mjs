#!/usr/bin/env node
/**
 * Scaffold a new slide deck inside `decks/<slug>/` from a template.
 *
 * Usage:
 *   npm run new -- --list
 *   npm run new -- my-talk --template presentation
 *   npm run new -- q4-report --template research-briefing
 *   npm run new -- q4-report --mode handout          # backwards-compatible alias
 */

import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const TEMPLATES_ROOT = path.resolve(process.cwd(), 'template')

async function listTemplates() {
  const entries = await fs.readdir(TEMPLATES_ROOT, { withFileTypes: true })
  const out = []
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const slidesPath = path.join(TEMPLATES_ROOT, entry.name, 'slides.md')
    try {
      await fs.access(slidesPath)
    } catch {
      continue
    }
    let meta = { name: entry.name, description: '', mode: entry.name === 'handout' ? 'handout' : 'presentation' }
    try {
      const raw = await fs.readFile(path.join(TEMPLATES_ROOT, entry.name, 'template.json'), 'utf8')
      meta = { ...meta, ...JSON.parse(raw) }
    } catch {
      // template.json is optional
    }
    out.push({ id: entry.name, ...meta })
  }
  return out.sort((a, b) => a.id.localeCompare(b.id))
}

function parseArgs(argv) {
  let slug = ''
  let template = ''
  let listOnly = false

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]
    if (token === '--list' || token === '-l') {
      listOnly = true
    } else if ((token === '--template' || token === '-t' || token === '--mode') && argv[i + 1]) {
      template = argv[i + 1]
      i += 1
    } else if (!token.startsWith('--') && !slug) {
      slug = token
    }
  }
  return { slug, template: template || 'presentation', listOnly }
}

async function main() {
  const { slug, template, listOnly } = parseArgs(process.argv.slice(2))
  const templates = await listTemplates()

  if (listOnly) {
    console.log('Available templates:')
    for (const t of templates) {
      const suffix = t.description ? ` — ${t.description}` : ''
      console.log(`  ${t.id} (${t.mode})${suffix}`)
    }
    return
  }

  if (!slug) {
    const ids = templates.map((t) => t.id).join('|')
    console.error(`Usage: npm run new -- <slug> [--template ${ids}]`)
    console.error('       npm run new -- --list')
    process.exit(1)
  }
  if (!/^[a-z0-9][a-z0-9-_]*$/i.test(slug)) {
    console.error(`Invalid slug "${slug}". Use letters, numbers, hyphens, or underscores.`)
    process.exit(1)
  }

  const chosen = templates.find((t) => t.id === template)
  if (!chosen) {
    const ids = templates.map((t) => t.id).join(', ')
    console.error(`Unknown template "${template}". Available: ${ids}`)
    process.exit(1)
  }

  const srcDir = path.join(TEMPLATES_ROOT, chosen.id)
  const destDir = path.resolve(process.cwd(), 'decks', slug)

  try {
    await fs.access(destDir)
    console.error(`Destination already exists: decks/${slug}`)
    process.exit(1)
  } catch {
    // Does not exist yet
  }

  await fs.mkdir(destDir, { recursive: true })
  await fs.cp(srcDir, destDir, {
    recursive: true,
    filter: (src) => path.basename(src) !== 'template.json' && path.basename(src) !== 'node_modules',
  })

  console.log(`Created decks/${slug} from template/${chosen.id}.`)
  console.log('')
  console.log('Next steps:')
  console.log(`  1. Customize accent tokens in decks/${slug}/style.css and content in decks/${slug}/slides.md`)
  console.log(`  2. Preview: npx slidev decks/${slug}/slides.md --open`)
  console.log(`  3. Run QA:  node scripts/qa-overflow.mjs --entry decks/${slug}/slides.md --out .qa-output/${slug}`)
  console.log(`  4. Export:  node scripts/export-pdf.mjs --entry decks/${slug}/slides.md --out dist/${slug}.pdf --mode ${chosen.mode}`)
}

main().catch((err) => {
  console.error('[create-deck] Error:', err)
  process.exit(1)
})
