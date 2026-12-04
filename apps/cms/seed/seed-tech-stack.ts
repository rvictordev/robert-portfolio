// Fills Site → About → Tech stack with the tools this portfolio is built with.
// Only runs when the list is empty, so it never overwrites edits made in the admin.
//
// Usage (from apps/cms, with Postgres running):
//   pnpm payload run seed/seed-tech-stack.ts
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Site } from '../src/payload-types'

type Tool = NonNullable<NonNullable<Site['about']>['techStack']>[number]

const tools: Tool[] = [
  { name: 'HTML', group: 'build', icon: 'html' },
  { name: 'CSS', group: 'build', icon: 'css' },
  { name: 'TypeScript', group: 'build', icon: 'typescript' },
  { name: 'Astro', group: 'build', icon: 'astro' },
  { name: 'React', group: 'build', icon: 'react' },
  { name: 'Next.js', group: 'build', icon: 'nextjs' },
  { name: 'Payload CMS', group: 'cms', icon: 'payload' },
  { name: 'PostgreSQL', group: 'cms', icon: 'postgres' },
  { name: 'Node.js', group: 'tooling', icon: 'nodejs' },
  { name: 'pnpm', group: 'tooling', icon: 'pnpm' },
  { name: 'Docker', group: 'tooling', icon: 'docker' },
  { name: 'Vitest', group: 'tooling', icon: 'vitest' },
  { name: 'Playwright', group: 'tooling', icon: 'playwright' },
]

const payload = await getPayload({ config })
const site = await payload.findGlobal({ slug: 'site' })

if (site.about?.techStack?.length) {
  console.log(`skip   tech stack already has ${site.about.techStack.length} tools`)
} else {
  await payload.updateGlobal({ slug: 'site', data: { about: { ...site.about, techStack: tools } } })
  console.log(`added  ${tools.length} tools to the tech stack`)
}
process.exit(0)
