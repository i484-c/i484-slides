#!/usr/bin/env node
/**
 * Scaffold a new slide deck inside `decks/<slug>/` from template.
 *
 * Usage:
 *   npm run new -- my-talk --mode presentation
 *   npm run new -- q4-report --mode handout
 */

import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

function parseArgs(argv) {
  let slug = ''
  let mode = 'presentation'

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i]
    if (token === '--mode' && argv[i + 1]) {
      mode = argv[i + 1]
      i += 1
    } else if (!token.startsWith('--') && !slug) {
      slug = token
    }
  }
  return { slug, mode }
}

async function main() {
  const { slug, mode } = parseArgs(process.argv.slice(2))
  if (!slug) {
    console.error('Usage: npm run new -- <slug> [--mode presentation|handout]')
    process.exit(1)
  }
  if (!/^[a-z0-9][a-z0-9-_]*$/i.test(slug)) {
    console.error(`Invalid slug "${slug}". Use letters, numbers, hyphens, or underscores.`)
    process.exit(1)
  }
  if (mode !== 'presentation' && mode !== 'handout') {
    console.error(`Invalid mode "${mode}". Choose "presentation" or "handout".`)
    process.exit(1)
  }

  const srcDir = path.resolve(process.cwd(), 'template', mode)
  const destDir = path.resolve(process.cwd(), 'decks', slug)

  try {
    await fs.access(destDir)
    console.error(`Destination already exists: decks/${slug}`)
    process.exit(1)
  } catch {
    // Does not exist yet
  }

  await fs.mkdir(destDir, { recursive: true })
  await fs.cp(srcDir, destDir, { recursive: true })

  console.log(`Created decks/${slug} from template/${mode}.`)
  console.log('')
  console.log('Next steps:')
  console.log(`  1. Customize theme tokens in decks/${slug}/style.css and fonts in decks/${slug}/slides.md`)
  console.log(`  2. Preview: npx slidev decks/${slug}/slides.md --open`)
  console.log(`  3. Run QA:  node scripts/qa-overflow.mjs --entry decks/${slug}/slides.md --out .qa-output/${slug}`)
  console.log(`  4. Export:  node scripts/export-pdf.mjs --entry decks/${slug}/slides.md --out dist/${slug}.pdf --mode ${mode}`)
}

main().catch((err) => {
  console.error('[create-deck] Error:', err)
  process.exit(1)
})
