# Grammar Toolkit AI Dashboard

A modern, ultra-advanced React application for grammar parsing and analysis with premium SaaS aesthetics.

## Features

- ✨ Apple-level minimalism with futuristic AI dashboard design
- 🪟 Glassmorphism + Neumorphism blend
- 🎨 Gradient accents, soft shadows, blur effects
- 😊 Highly aesthetic emoji usage for visual hierarchy
- ⚛️ React 18 with Vite
- 🎨 Tailwind CSS + CSS variables theme system
- 🎭 Framer Motion advanced animations
- 🧩 Component-driven scalable architecture
- 📱 Fully responsive (mobile, tablet, desktop)
- 🌙 Dark/Light/System theme switcher
- 🔄 Smooth page transitions
- ✨ Micro-interactions and hover effects
- 💀 Skeleton loaders and animated placeholders
- 🔔 Modern modal, dropdown, toast notification system
- ⌨️ Command palette (⌘K style)
- 📊 AI dashboard layout with analytics cards, charts, kanban, timeline

## Getting Started

1. Navigate to the react-app directory:
   ```bash
   cd react-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI primitives
│   ├── Sidebar.jsx
│   ├── Navbar.jsx
│   └── CommandPalette.jsx
├── layouts/
│   └── Layout.jsx
├── pages/
│   └── Dashboard.jsx
├── hooks/
│   ├── useTheme.js
│   └── useCommandPalette.js
├── stores/
│   ├── themeStore.js
│   └── grammarStore.js
├── utils/
│   ├── animations.js
│   └── cn.js
├── styles/
│   └── globals.css
├── App.jsx
└── main.jsx
```

## Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Charts**: Recharts
- **Icons**: Lucide React
- **UI Components**: Headless UI
- **Drag & Drop**: @dnd-kit
- **Routing**: React Router v6
- **Utilities**: clsx, tailwind-merge

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint