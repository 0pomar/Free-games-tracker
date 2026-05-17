# 🎮 Free Games Tracker

> Track 100% free and heavily discounted games from **Epic Games Store** and **Steam** — in real-time, no API keys required.

![Free Games Tracker](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-purple)

---

## ✨ Features

- **🆓 Real-time free games** from Epic Games Store & Steam (no API keys needed)
- **⏰ Auto-refresh** every hour via Next.js ISR + server-side caching
- **🔍 Search** across all games by name or genre
- **🎛️ Platform filter** — All / Epic / Steam
- **📅 Expiry countdowns** — see exactly how much time is left
- **📱 Fully responsive** — mobile, tablet, desktop
- **⚡ Skeleton loaders** during fetch
- **🔔 Toast notifications** for manual refresh
- **♾️ Infinite scroll** for large game lists
- **🎮 Game detail pages** with full metadata
- **🌙 Dark gaming aesthetic** — Bebas Neue + Outfit fonts, cyan/purple palette
- **🎬 Framer Motion animations** throughout
- **🗺️ SEO** — meta tags, Open Graph, sitemap, robots.txt
- **🚀 Vercel-ready** — zero config deployment

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion 11 |
| State | Zustand 4 |
| Icons | Lucide React |
| Notifications | react-hot-toast |
| Fonts | Bebas Neue + Outfit + JetBrains Mono |
| Deployment | Vercel |

---

## 📁 Project Structure

```
free-games-tracker/
├── app/
│   ├── api/
│   │   ├── epic/route.ts        # Epic Games API endpoint
│   │   ├── steam/route.ts       # Steam API endpoint
│   │   └── games/route.ts       # Combined search endpoint
│   ├── game/[id]/page.tsx       # Game detail page
│   ├── layout.tsx               # Root layout + SEO metadata
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles
│   ├── sitemap.ts               # Dynamic sitemap
│   └── robots.ts                # Robots.txt
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Sticky navigation bar
│   │   ├── HeroSection.tsx      # Hero with stats
│   │   └── Footer.tsx           # Footer with links
│   ├── game/
│   │   ├── GameCard.tsx         # Individual game card
│   │   └── GamesSection.tsx     # Main games grid with sections
│   └── ui/
│       ├── FilterBar.tsx        # Platform filter + refresh
│       ├── SearchBar.tsx        # Search input
│       ├── Skeleton.tsx         # Loading skeletons
│       ├── SectionHeader.tsx    # Section titles
│       └── ErrorState.tsx       # Error display
├── hooks/
│   └── useGames.ts              # Main data fetching hook
├── services/
│   ├── epicService.ts           # Epic Games API logic
│   └── steamService.ts          # Steam API logic
├── store/
│   └── gamesStore.ts            # Zustand global state
├── types/
│   └── index.ts                 # TypeScript types
├── lib/
│   └── utils.ts                 # Utility functions
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── vercel.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/free-games-tracker.git
cd free-games-tracker

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## ☁️ Deploy to Vercel

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/free-games-tracker)

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts — no environment variables needed!
```

### Option 3: GitHub Integration

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Click **Deploy** — that's it!

> ✅ **No environment variables required.** All APIs are public and free.

---

## 🔌 Data Sources

### Epic Games Store

Uses the public Epic Games promotional catalog API:
```
https://store-site-backend-static-ipv4.ak.epicgames.com/freeGamesPromotions
```
- No authentication required
- Returns current and upcoming free games
- Data cached for 1 hour via Next.js `revalidate`

### Steam

Uses Steam's public Store API (no API key needed):
```
https://store.steampowered.com/api/featuredcategories
https://store.steampowered.com/api/appdetails?appids={id}
```
- Fetches featured/special deals and free-to-play games
- Filters for 100% discounted or free games
- Details fetched per-app in parallel

---

## ⚙️ Configuration

The app works with zero configuration. Optional customizations in `next.config.js`:

```js
// Adjust cache duration (default: 3600 seconds = 1 hour)
export const revalidate = 3600;
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary BG | `#080B14` |
| Card BG | `#111827` |
| Accent Cyan | `#00D9FF` |
| Accent Green | `#00FF88` |
| Accent Purple | `#7B2FBE` |
| Display Font | Bebas Neue |
| Body Font | Outfit |
| Mono Font | JetBrains Mono |

---

## 📝 License

MIT License — feel free to use, modify, and distribute.

---

## 🙏 Acknowledgments

- [Epic Games Store](https://store.epicgames.com) for their public promotions API
- [Steam](https://store.steampowered.com) for their open store API
- Built with ❤️ for the gaming community
