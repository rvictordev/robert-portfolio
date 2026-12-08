# Project Workflow

Follow this workflow when making changes in this repository:

1. **Get project context first.** Read the existing Graphify report and query or inspect the graph for the relevant project area. The current graph is based on `docs/PROJECT.md`; check its scope and freshness, and do not overwrite it just to answer a context question. Then read the relevant sections of `docs/PROJECT.md` and any app-specific `AGENTS.md` or other local instructions. Treat source code and current project docs as authoritative if the graph is stale or conflicts with them.
2. **Use relevant skills and documentation.** For frontend or UI work, consult the applicable UI/UX, frontend design, accessibility, and performance skills. For other work, use the skills and official technical documentation that match the task. Follow app-specific instructions as well.
3. **Implement the requested change.** Keep the change within scope and avoid adding dependencies unless the task needs them. If dependencies are added, identify them and why they were needed.
4. **Verify the change.** Run the relevant existing tests and checks for the affected app, plus a build when appropriate. Add or change tests when needed to cover the behavior. If a check cannot be run, report why and what remains unverified.
5. **Close with a readiness summary.** State what changed and what checks passed or failed. List any dependencies added and outstanding tasks, blockers, or other pending items. Review the working tree and say whether the change appears ready to push, with the reasons and any caveats. Do not push unless the user asks.
