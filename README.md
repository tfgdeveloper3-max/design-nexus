# NEXUS Landing Page — Setup Guide

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **GSAP 3** (ScrollTrigger, animations)
- **Framer Motion** (installed, ready to extend)
- **shadcn/ui** compatible (clsx + tailwind-merge + CVA)
- **Lucide React** (icons)
- **next/font** (Space Grotesk, Syne, JetBrains Mono)

---

## 🚀 Setup Commands (Step by step)

### Step 1 — Create Project (if starting fresh)
```bash
npx create-next-app@14 nexus-landing --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd nexus-landing
```

> **OR** just copy this entire `nexus-landing/` folder to your machine and skip to Step 3.

---

### Step 2 — Install Dependencies
```bash
npm install gsap framer-motion clsx tailwind-merge class-variance-authority @radix-ui/react-slot lucide-react
```

**OR with yarn:**
```bash
yarn add gsap framer-motion clsx tailwind-merge class-variance-authority @radix-ui/react-slot lucide-react
```

**OR with pnpm:**
```bash
pnpm add gsap framer-motion clsx tailwind-merge class-variance-authority @radix-ui/react-slot lucide-react
```

---

### Step 3 — Replace / copy these files into your project:

```
nexus-landing/
├── src/
│   ├── app/
│   │   ├── globals.css          ← Replace existing
│   │   ├── layout.tsx           ← Replace existing
│   │   └── page.tsx             ← Replace existing
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Cursor.tsx
│   │   │   └── ProgressBar.tsx
│   │   └── sections/
│   │       ├── Navbar.tsx
│   │       ├── Hero.tsx
│   │       ├── Marquee.tsx
│   │       ├── Features.tsx
│   │       ├── Stats.tsx
│   │       ├── Bento.tsx
│   │       ├── Testimonials.tsx
│   │       ├── CTA.tsx
│   │       └── Footer.tsx
│   └── lib/
│       └── utils.ts
├── tailwind.config.ts           ← Replace existing
├── next.config.mjs
├── tsconfig.json
└── package.json
```

---

### Step 4 — Run the dev server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

### Step 5 — Build for production
```bash
npm run build
npm run start
```

---

## 🎨 Customization

### Change brand colors
Edit `:root` in `src/app/globals.css`:
```css
:root {
  --accent: #6c63ff;    /* primary purple */
  --accent2: #a855f7;   /* secondary purple */
  --accent3: #22d3ee;   /* cyan accent */
}
```

### Change fonts
Edit `src/app/layout.tsx` — swap `Space_Grotesk`, `Syne`, `JetBrains_Mono` for any Google Font.

### Add shadcn/ui components
```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card badge input
```

### Use Framer Motion (already installed)
```tsx
import { motion } from "framer-motion"

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  ...
</motion.div>
```

---

## 📁 Component Overview

| Component | Description |
|-----------|-------------|
| `Cursor` | Custom animated cursor with blend mode |
| `ProgressBar` | Scroll progress indicator at top |
| `Navbar` | Sticky nav with blur on scroll |
| `Hero` | Full-screen hero with particles + GSAP word reveal |
| `Marquee` | Infinite scrolling ticker |
| `Features` | 3x2 grid with scroll-triggered animations |
| `Stats` | Animated counting numbers |
| `Bento` | Magazine-style bento grid layout |
| `Testimonials` | 3-column review cards |
| `CTA` | Email signup with glow effects |
| `Footer` | Simple responsive footer |

---

## 🔧 Troubleshooting

**GSAP SSR error?**
All GSAP components are already marked `"use client"` — no issues.

**Fonts not loading?**
Make sure you have internet connection on first run (next/font downloads from Google).

**Cursor not visible?**
Custom cursor is hidden on touch devices automatically via CSS.
