# Claude Rules — WhoAmIOnline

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
