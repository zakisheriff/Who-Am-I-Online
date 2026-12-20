# Agent Rules — WhoAmIOnline

## Git workflow (MANDATORY)

After **every** change, commit and push to GitHub. This is a must-follow rule.

Remote: `https://github.com/zakisheriff/Who-Am-I-Online.git` (branch `main`)

First-time setup (already done):

```bash
git remote add origin https://github.com/zakisheriff/Who-Am-I-Online.git
git branch -M main
git push -u origin main
```

After each change:

```bash
git add -A
git commit -m "<type>: <short description>"
git push
```

### Commit message rules

- Use Conventional Commit prefixes: `feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`, `perf:`, `test:`.
- Keep the subject short, lowercase after the prefix, imperative mood (e.g. `feat: add profile card`).
- **Never** add a `Co-Authored-By` line or any mention of Claude/AI as co-author. Commit with no co-author trailer at all.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
