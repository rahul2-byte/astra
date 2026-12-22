<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project management workflow

All agent work on this repo follows the maintainer's local workflow file (`~/Project/plane-hub/docs/WORKFLOW.md`, not part of this repo). In short:

- Ticket first: every change starts from a Plane ticket (`ASTRA-<n>`); keep its state and comments current.
- Work in a separate git worktree on a new branch `ASTRA-<n>-<slug>` off `main`, never in the main checkout.
- Before opening a PR, run the checks: `npm ci && npm test -- --run && npm run lint && npx tsc --noEmit && npm run build`.
- Open the PR with `.github/PULL_REQUEST_TEMPLATE.md` filled in and link it on the ticket.
- Enable auto-merge only when the change is not human-gated (CI/deploy config, agent instruction files, auth/secrets, dependencies, etc. need a human merge).
