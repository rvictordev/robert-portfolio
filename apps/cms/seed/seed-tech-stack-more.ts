// Adds JavaScript, PHP, WordPress, MySQL and Claude Code to Site → About → Tech stack.
// Each goes in after its neighbour in the same group; a tool already listed is skipped,
// so running it twice changes nothing and edits made in the admin are kept.
//
// Usage (from apps/cms, with Postgres running):
//   pnpm payload run seed/seed-tech-stack-more.ts
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Site } from '../src/payload-types'

type Tool = NonNullable<NonNullable<Site['about']>['techStack']>[number]

// [tool, the tool it follows]
const additions: [Tool, string][] = [
  [{ name: 'JavaScript', group: 'build', icon: 'javascript' }, 'CSS'],
  [{ name: 'PHP', group: 'build', icon: 'php' }, 'Next.js'],
  [{ name: 'WordPress', group: 'cms', icon: 'wordpress' }, 'Payload CMS'],
  [{ name: 'MySQL', group: 'cms', icon: 'mysql' }, 'PostgreSQL'],
  [{ name: 'Claude Code', group: 'tooling', icon: 'claude-code' }, 'Playwright'],
]

const payload = await getPayload({ config })
const site = await payload.findGlobal({ slug: 'site' })
const stack: Tool[] = (site.about?.techStack ?? []).map(({ id: _id, ...tool }) => tool)

for (const [tool, after] of additions) {
  if (stack.some((t) => t.name === tool.name)) {
    console.log(`skip   ${tool.name} is already listed`)
    continue
  }
  const i = stack.findIndex((t) => t.name === after)
  // Neighbour gone: put it after the last tool of its group, else at the end.
  const lastOfGroup = stack.map((t) => t.group).lastIndexOf(tool.group)
  const at = i >= 0 ? i + 1 : lastOfGroup >= 0 ? lastOfGroup + 1 : stack.length
  stack.splice(at, 0, tool)
  console.log(`added  ${tool.name}`)
}

await payload.updateGlobal({ slug: 'site', data: { about: { ...site.about, techStack: stack } } })
process.exit(0)
