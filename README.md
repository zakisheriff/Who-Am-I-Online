# <div align="center">Who Am I Online</div>

<div align="center">
<strong>100% Free Digital Footprint Search - Find Every Public Profile Tied to a Username or Email</strong>
</div>

<br />

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-61dafb?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

</div>

<br />

> **"Your digital footprint should be transparent to you."**
>
> Who Am I Online isn't just another username lookup tool; it's a fast, open-source OSINT utility for mapping public online presence.  
> Built with Next.js App Router and a Matrix-inspired CRT terminal aesthetic, it is designed to discover and parse public profiles across platforms in real time.

---

## 🌟 Vision

Who Am I Online's mission is to be:

- **A completely free digital footprint tool** - no paywalls, no accounts, no subscriptions
- **A real-time streaming profile scanner** for checking usernames and emails across public platforms
- **A clean, fast web application** with a retro Matrix / CRT terminal interface

---

## ✨ Why Who Am I Online?

Your online presence is scattered across dozens of social networks, developer hubs, gaming platforms, and communities.  
Who Am I Online brings that visibility together in one place - **100% free and open source**.

---

## 🎨 Matrix / CRT Terminal Design

- **Terminal Aesthetics**  
  Custom CSS theme tokens (`--neon: #00ff41`, `--bg: #000000`) with phosphor glow, blinking carets, and subtle CRT scanlines.

- **Translucent Panels**  
  Glass-like `.panel` overlays with `backdrop-filter: blur(6px)` keep results readable over the live background.

- **Canvas Digital Rain**  
  Interactive `MatrixRain` `<canvas>` background with DPR scaling, tab-visibility pause/resume, and `prefers-reduced-motion` support.

- **Monospace & Display Typography**  
  Google Fonts `JetBrains Mono` and `VT323` for crisp, terminal-native legibility.

---

## 🔍 Profile Discovery Engine

- **Typed Streaming Architecture**  
  `StreamEvent` protocol (`start`, `progress`, `hit`, `done`, `error`) built for live, incremental result streaming.

- **Resilient HTTP Fetching**  
  Timeout-bounded (`9000ms` default) and `AbortSignal`-aware `get` / `getJson` helpers with `no-store` caching and response size caps.

- **Open Graph & Metadata Parsing**  
  Extracts `og:title`, `twitter:title`, descriptions, avatars, and cleans platform suffixes from profile page HTML.

- **Platform Categorization**  
  Supports 12 profile categories (`social`, `dev`, `gaming`, `music`, `video`, `art`, `writing`, `professional`, `finance`, `shopping`, `community`, `other`) with `simple-icons` glyphs.

---

## 📁 Project Structure

```
WhoAmIOnline/
├── src/
│   ├── app/
│   │   ├── favicon.ico           # App icon
│   │   ├── globals.css           # Matrix theme tokens, scanlines, animations
│   │   ├── layout.tsx            # Root layout, fonts, metadata, dark viewport
│   │   └── page.tsx              # Main entry page (in development)
│   ├── components/
│   │   └── MatrixRain.tsx        # Canvas digital rain background
│   ├── hooks/                    # Custom React hooks
│   └── lib/
│       ├── http.ts               # Fetch helpers with timeouts & AbortSignal
│       ├── meta.ts               # HTML entity decoder & Open Graph meta parser
│       └── types.ts              # Mode, Category, Profile, and StreamEvent types
├── public/                       # Static assets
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

### 3. Run the Application

```bash
npm run dev
```

Visit **http://localhost:3000** 🎉

### 4. Build for Production

```bash
npm run build
npm run start
```

---

## 🎯 Key Features

### Implemented Foundation

✅ **Matrix / CRT UI System** - Custom CSS variables, scanlines, glow effects, and print styles  
✅ **Digital Rain Canvas** - Smooth `requestAnimationFrame` rain with reduced-motion & visibility handling  
✅ **Profile & Stream Types** - Strongly typed `Profile`, `Mode`, `Category`, and `StreamEvent` models  
✅ **HTTP & Meta Parsers** - Timeout/abort-safe fetcher and Open Graph / HTML entity parser  

### In Progress

🚧 **Platform Checkers & Streaming API** - Server-side username and email lookup endpoints  
🚧 **Search & Results UI** - Interactive terminal search bar, live progress, and profile cards  

---

## 🔧 Tech Stack

### Framework & Runtime
- **Next.js 16.5** (App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **React 19.3**
- **TypeScript 5**

### Styling & Assets
- **Tailwind CSS v4** (`@tailwindcss/turbopack`)
- **Google Fonts** (`JetBrains Mono`, `VT323`)
- **simple-icons** - Brand & platform vector glyphs

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

MIT License - 100% Free and Open Source

---

## ☕️ Support the Project

If Who Am I Online helped you check your digital footprint or inspired your next project:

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
