# <div align="center">Who Am I Online</div>

<div align="center">
<strong>100% Free Digital Footprint Search Across 250+ Top Sites</strong>
</div>

<br />

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-61dafb?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

<br />

<a href="https://whoamionline.theatom.lk">
<img src="https://img.shields.io/badge/View%20Live%20Demo-Click%20Here-0071e3?style=for-the-badge&logo=safari&logoColor=white" height="50" />
</a>

<br />
<br />

**[Visit Live Site: https://whoamionline.theatom.lk](https://whoamionline.theatom.lk)**

</div>

<br />

> **"Your digital footprint should be transparent to you."**
>
> Who Am I Online isn't just another username lookup tool; it's a fast, open-source OSINT utility for auditing your public presence.  
> Search a username, email, or phone number across 250+ top sites and see every public profile tied to it - free, no sign up, nothing stored.

---

## 🌟 Vision

Who Am I Online's mission is to be:

- **A completely free digital footprint tool** - no paywalls, no accounts, no subscriptions, ever
- **A real-time streaming profile scanner** checking 250+ top platforms in seconds with false-positive filtering
- **A privacy-first web application** with zero data retention and actionable account cleanup tools

---

## ✨ Why Who Am I Online?

Your online presence is scattered across social networks, developer hubs, gaming platforms, forums, and dating sites.  
Who Am I Online brings that visibility together in one place - **100% free and nothing stored**.

---

## 🎨 Dual-Theme Design (Battleworld & Matrix)

- **Battleworld Light Theme**  
  Crisp marble backdrop with `@zakisheriff/liquid-glass` translucent surfaces and clean typography.

- **Matrix CRT Terminal Theme**  
  Dark `#000000` canvas with `#00ff41` neon tokens, phosphor glow, subtle CRT scanlines, and live `MatrixRain` digital rain.

- **Zero-Flash Theme Boot**  
  `theme-boot.ts` restores your selected skin before hydration using `localStorage` and `useSyncExternalStore`.

- **Responsive Masonry & Cards**  
  Profile cards with avatars, banners, bios, follower counts, and `simple-icons` platform glyphs.

---

## 🔍 Real-Time Streaming Discovery Engine

- **NDJSON Streaming API**  
  `POST /api/search` streams `StreamEvent` objects (`start`, `progress`, `hit`, `miss`, `done`, `error`) live as checks complete.

- **250+ Top Platform Coverage**  
  Combines 30+ dedicated platform extractors (LinkedIn, Instagram, Facebook, Threads, YouTube, X, TikTok, GitHub, Reddit, Bluesky, Steam, Chess.com, etc.), custom `SITES` probes, and top-ranked `catalog.json` platforms.

- **Email & Discovered-Handle Fan-Out**  
  Checks email registration across Gravatar, GitHub, Spotify, X (Twitter), WordPress.com, and Freelancer, and automatically fans out to any uncovered GitHub username.

- **Ghost-Name Control Checks**  
  Tests sites against a random nonexistent username (`ghostName`) to automatically filter out wildcard false positives.

- **Wall & Bot-Challenge Filtering**  
  Detects Cloudflare, Vercel Security Checkpoint, and DDoS-Guard interstitials so blocked responses aren't reported as hits.

---

## 🔐 Privacy & Cleanup Tools

- **Zero Storage Architecture**  
  Every search runs on demand with `no-store` caching - no database, no user accounts, and no search history saved.

- **Data Broker Exposure Alerts**  
  Detects work profiles (LinkedIn, GitHub, Behance, etc.) and surfaces direct opt-out links for 13 contact-enrichment brokers (Apollo, ZoomInfo, RocketReach, Hunter, and more).

- **Direct Account Deletion Links**  
  One-click deletion links for 40+ major platforms (with DuckDuckGo fallback for others) to help clean up old accounts.

- **Client-Side Exports**  
  Export discovered profiles as **JSON**, **CSV**, or **plain text** directly in the browser.

---

## 📁 Project Structure

```
WhoAmIOnline/
├── src/
│   ├── app/
│   │   ├── api/search/route.ts   # Streaming NDJSON search endpoint
│   │   ├── blog/                 # Privacy & OSINT guides + RSS feed
│   │   ├── platforms/page.tsx    # Full searchable directory of 250+ platforms
│   │   ├── privacy/page.tsx      # Privacy policy & zero-storage commitment
│   │   ├── llms.txt/route.ts     # Machine-readable site index for LLMs
│   │   ├── llms-full.txt/route.ts# Full LLM documentation endpoint
│   │   ├── globals.css           # Dual theme tokens, scanlines, animations
│   │   ├── layout.tsx            # Root layout, fonts, analytics, metadata
│   │   └── page.tsx              # Main search & results page
│   ├── components/               # SearchPanel, Results, ProfileCard, BrokerExposure, MatrixRain, etc.
│   ├── content/posts/            # 40 in-depth digital footprint & privacy articles
│   ├── data/catalog.json         # Top-ranked platform definitions
│   ├── hooks/useSearch.ts        # Streaming NDJSON client hook with abort support
│   └── lib/
│       ├── extractors/           # 30+ dedicated platform extractors (LinkedIn, YouTube, IG, FB, Threads, GitHub, etc.)
│       ├── engine.ts             # Concurrent search orchestrator & ghost-name filter
│       ├── catalog.ts            # Catalog matcher & wall detector
│       ├── probe.ts              # Custom site probe runner
│       ├── enrich.ts             # HTML metadata & profile enrichment
│       ├── brokers.ts            # 13 data broker opt-out directory
│       ├── deletion.ts           # Direct account deletion URLs
│       ├── export.ts             # JSON, CSV, and text exporters
│       ├── http.ts               # Undici-backed fetch helper with timeouts & AbortSignal
│       ├── meta.ts               # HTML entity decoder & Open Graph parser
│       └── types.ts              # Mode, Category, Profile, and StreamEvent types
├── public/                       # Brand assets & PWA icons
├── next.config.ts                # Next.js config (cacheComponents, turbopack)
├── tsconfig.json                 # TypeScript configuration
└── package.json                  # Dependencies & scripts
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v18+)
- **npm**

### 1. Clone the Repository

```bash
git clone https://github.com/zakisheriff/Who-Am-I-Online.git
cd Who-Am-I-Online
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration (Optional)

Create `.env.local` to raise GitHub API rate limits during email lookups:

```env
GITHUB_TOKEN=your-github-personal-access-token
```

### 4. Run the Application

```bash
npm run dev
```

Visit **http://localhost:3000** 🎉

### 5. Build for Production

```bash
npm run build
npm run start
```

---

## 🎯 Key Features

### For Users

✅ **Username, Email & Phone Search** - Check 250+ top public platforms in one real-time stream  
✅ **Rich Profile Cards** - View avatars, bios, follower counts, locations, and join dates  
✅ **Category Filtering** - Filter across 15 categories (social, dev, gaming, music, dating, forums, and more)  
✅ **Account Deletion Helper** - Direct links to close old or unwanted accounts  
✅ **Data Broker Opt-Out Guide** - Spot work-profile exposure and jump to broker removal pages  
✅ **Export Results** - Download findings as JSON, CSV, or plain text  
✅ **No Sign-Up & Zero Storage** - Nothing is logged or saved on the server  

---

## 🔧 Tech Stack

### Framework & Runtime
- **Next.js 16.5** (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **React 19.3**
- **TypeScript 5**
- **Undici** - High-performance HTTP client for concurrent server-side probing

### Styling & Assets
- **Tailwind CSS v4** (`@tailwindcss/turbopack`)
- **@zakisheriff/liquid-glass** - Glassmorphism UI primitives
- **Fontsource** (`Anton`, `JetBrains Mono`, `Oswald`, `VT323`)
- **simple-icons** - Brand & platform vector glyphs
- **Vercel Analytics & Speed Insights**

---

## 📜 API Documentation

### Search Endpoint
- `POST /api/search` - Accepts `{ query, mode }` (`"username"` or `"email"`), returns an `application/x-ndjson` stream of `StreamEvent` objects (`start`, `progress`, `hit`, `miss`, `done`, `error`)

### Public & Machine-Readable Endpoints
- `GET /platforms` - Browse all supported platforms
- `GET /blog` & `GET /blog/rss.xml` - Digital footprint guides and RSS feed
- `GET /llms.txt` & `GET /llms-full.txt` - LLM-friendly documentation
- `GET /sitemap.xml` & `GET /robots.txt` - SEO indexing endpoints

---

## 🌐 Deployment

### Vercel (Recommended)
1. Push repository to GitHub
2. Import project in Vercel (supports `maxDuration = 300` on `/api/search`)
3. Optionally set `GITHUB_TOKEN` in environment variables
4. Deploy

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

MIT License - 100% Free and Open Source

---

## ☕️ Support the Project

If Who Am I Online helped you audit your digital footprint or clean up old accounts:

- Consider buying me a coffee
- It keeps development alive and motivates future updates

<div align="center">
<a href="https://buymeacoffee.com/theoneatom">
<img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" height="60" width="217">
</a>
</div>

---

<p align="center">
Made by <strong>Zaki Sheriff</strong>
</p>

<p align="center">
<em>Know what the internet knows about you.</em>
</p>
