# Who Am I Online

Free digital footprint search. Type a username or email and see every public profile tied to it across 2,800+ platforms: social, developer, gaming, dating, adult, forums, music, video, shopping and work sites.

No accounts, no paywall, nothing stored.

**Live:** https://whoamionline.theatom.lk

## Features

- Username and email search, streamed live as results are confirmed
- Rich profile cards: avatar, banner, name, bio, location, followers, posts, join and last active dates, linked accounts and extra fields
- Summary of every picture, name, email, location and website found
- Full list of every platform checked, with found, not found and could not verify states
- Filter, sort, grid or list view
- Export as printable report, text, CSV or JSON
- Direct link to each platform's account deletion page
- Two themes: Matrix and Battleworld

## How it works

1. **Extractors:** public APIs for about twenty large platforms return detailed profiles.
2. **Page rules:** curated checks that read public profile pages and their structured data.
3. **Catalog:** about 2,800 detection rules adapted from the open [maigret](https://github.com/soxoj/maigret) project (MIT).

Every rule is verified against a known account and a random username that should not exist. Bot walls count as "could not verify", never as found. No logins, private APIs or password reset tricks are used.

## Develop

```bash
npm install
npm run dev
```

Optional: set `GITHUB_TOKEN` for higher GitHub API limits.

Scripts:

- `npx tsx scripts/verify-sites.ts [ids...]` checks curated rules
- `npx tsx scripts/import-catalog.ts` rebuilds the catalog from maigret data
- `npx tsx scripts/audit-catalog.ts` removes rules that match random names

## Credits

Site catalog adapted from [maigret](https://github.com/soxoj/maigret), MIT licensed. See `src/data/CATALOG_LICENSE`.

Built by The Atom.
