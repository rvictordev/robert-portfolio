// Seeds the Projects collection from seed/projects.json.
// Each entry uploads its homepage screenshot to Media, then creates the project.
// Safe to re-run: projects whose slug already exists are skipped.
//
// Usage (from apps/cms, with Postgres running):
//   SEED_IMAGES=/path/to/screenshots pnpm payload run seed/seed-projects.ts
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPayload } from 'payload'
import config from '@payload-config'

type SeedProject = {
  file: string
  name: string
  url: string
  disciplines: string[]
  description: string
  alt: string
}

const dirname = path.dirname(fileURLToPath(import.meta.url))
const imagesDir = process.env.SEED_IMAGES
if (!imagesDir) throw new Error('Set SEED_IMAGES to the folder holding the screenshots.')

const entries: SeedProject[] = JSON.parse(fs.readFileSync(path.join(dirname, 'projects.json'), 'utf8'))
const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const payload = await getPayload({ config })

let created = 0
for (const [order, entry] of entries.entries()) {
  const slug = slugify(entry.name)
  const existing = await payload.find({ collection: 'projects', where: { slug: { equals: slug } }, limit: 1 })
  if (existing.docs.length) {
    console.log(`skip   ${entry.name} (already exists)`)
    continue
  }

  const image = await payload.create({
    collection: 'media',
    data: { alt: entry.alt },
    filePath: path.join(imagesDir, entry.file),
  })

  await payload.create({
    collection: 'projects',
    data: {
      name: entry.name,
      slug,
      url: entry.url,
      disciplines: entry.disciplines as never,
      description: entry.description,
      company: 'born-digital',
      image: image.id,
      order,
      // The first four start as the Selected work cards.
      featured: order < 4,
    },
  })
  created++
  console.log(`added  ${entry.name}`)
}

console.log(`Done: ${created} added, ${entries.length - created} skipped.`)
process.exit(0)
