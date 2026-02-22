# ⚖️ Legal Work Platform — Floating Hero Section

A Next.js 14 implementation of a "Legal Work Platform" hero section featuring floating animated cards, dark mode, and Framer Motion animations.

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v18 or higher → [Download here](https://nodejs.org)
- **npm** (comes bundled with Node.js)

To verify your installations:
```bash
node -v   # Should show v18+
npm -v    # Should show 9+
```

---

## 🚀 Installation & Setup

### Step 1 — Unzip the project
```bash
unzip legal-hero.zip
cd legal-hero
```

### Step 2 — Install dependencies
```bash
npm install
```
> This installs Next.js 14, Framer Motion, Lucide React, Tailwind CSS, and TypeScript. Takes ~30–60 seconds.

### Step 3 — Start the development server
```bash
npm run dev
```

### Step 4 — Open in your browser
```
http://localhost:3000
```

---

## 🛠️ Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build the app for production |
| `npm run start` | Start the production server (run build first) |
| `npm run lint` | Run ESLint to check for code issues |

---

## 📁 Project Structure

```
legal-hero/
├── app/
│   ├── globals.css          # Tailwind base + CSS variables for theming
│   ├── layout.tsx           # Root layout (font, metadata)
│   └── page.tsx             # Main hero page
├── components/
│   ├── FloatingCard.tsx     # FloatingCard + PortalCard components
│   └── DarkModeToggle.tsx   # Sun/Moon toggle button
├── tailwind.config.js       # Tailwind config with custom animations
├── postcss.config.js
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🧩 Component Overview

### `FloatingCard`
A reusable pill-shaped card component.

**Props:**
| Prop | Type | Description |
|---|---|---|
| `color` | `'blue' \| 'orange' \| 'dark' \| 'lavender'` | Background color variant |
| `rotation` | `number` | Rotation angle in degrees |
| `icon` | `LucideIcon` | Icon component from lucide-react |
| `label` | `string` | Text label displayed on the card |
| `delay` | `number` | Animation entrance delay (seconds) |
| `className` | `string` | Optional extra Tailwind classes |

**Usage:**
```tsx
import { FloatingCard } from '@/components/FloatingCard'
import { CreditCard } from 'lucide-react'

<FloatingCard
  color="blue"
  rotation={-12}
  icon={CreditCard}
  label="Billing"
  delay={0.1}
/>
```

### `PortalCard`
A unique variant card for the "John Doe - Portal" message preview. Accepts only `delay` and `className` props — layout and content are fixed by design.

```tsx
import { PortalCard } from '@/components/FloatingCard'

<PortalCard delay={0.3} />
```

### `DarkModeToggle`
A fixed-position button (top-right corner) that toggles dark mode. Persists user preference to `localStorage`.

---

## ✨ Features

- ✅ **Split Layout** — Text on the left, floating cards on the right
- ✅ **Reusable FloatingCard** — Accepts `color`, `rotation`, `icon`, `label` props
- ✅ **PortalCard Variant** — Custom layout for the client message card
- ✅ **Background Blobs** — Soft rounded shapes behind the content
- ✅ **Typography** — Plus Jakarta Sans via Google Fonts
- ✅ **Responsive Design** — Cards stack gracefully on mobile
- 🌙 **Dark Mode** — Toggle with persistence via localStorage ⭐
- ✨ **Framer Motion Animations** — Entrance animations + hover scale effects ⭐
- 🌊 **Floating CSS Animations** — Cards gently bob up and down ⭐

---

## 🎨 Tech Stack

| Tool | Version | Purpose |
|---|---|---|
| Next.js | 14.2.5 | Framework (App Router) |
| React | 18 | UI library |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3.4 | Styling |
| Framer Motion | 11 | Animations |
| Lucide React | 0.400 | Icons |

---

## 🌙 Dark Mode

Dark mode is supported out of the box. Click the **sun/moon icon** in the top-right corner to toggle. The preference is saved to `localStorage` and persists across page refreshes.

You can also set it programmatically by adding the `dark` class to the `<html>` element:
```js
document.documentElement.classList.add('dark')
```

---

## 🐛 Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- -p 3001
# Then visit http://localhost:3001
```

**Module not found errors?**
```bash
rm -rf node_modules
npm install
```

**TypeScript errors on build?**
```bash
npm run lint
``` 

<img width="1366" height="599" alt="Home-Page-Legal-Work" src="https://github.com/user-attachments/assets/edb0fc54-b4d4-43ba-86c7-0e5a547a405c" />
<img width="1366" height="599" alt="Home-Page-Light-Legal-Work" src="https://github.com/user-attachments/assets/d9a6b7ba-2b57-4c16-b6bc-6f14dcc37468" />

