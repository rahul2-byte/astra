<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project workflow (Plane)
All coding work follows the shared workflow in /home/zeek/.claude/WORKFLOW.md (Plane ticket → worktree branch → checks → cross-model review → merge, with human gates). Read it before any coding task or `git push`.
- Plane project: `ASTRA`.
- Remote: GitHub, public repo. Use the PR flow (WORKFLOW.md §3a). Never commit secrets.
- Check command: `npm ci && npm test -- --run && npm run lint && npx tsc --noEmit && npm run build`.
