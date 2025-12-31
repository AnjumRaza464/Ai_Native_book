# Quickstart Guide: AI-Native Book Website

**Date**: 2026-01-01
**Branch**: `001-ai-native-book-website`

## Prerequisites

- Node.js 18.17.0 or later
- npm, yarn, or pnpm
- Git

## Quick Setup (5 minutes)

### 1. Create Next.js Project

```bash
npx create-next-app@latest ai-native-book --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd ai-native-book
```

**Answers to prompts**:
- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes
- `src/` directory: Yes
- App Router: Yes
- Import alias: @/*

### 2. Install Dependencies

```bash
# shadcn/ui CLI
npx shadcn@latest init

# When prompted:
# - Style: Default
# - Base color: Slate
# - CSS variables: Yes

# Core shadcn/ui components
npx shadcn@latest add button card form input navigation-menu progress scroll-area switch

# MDX support
npm install @next/mdx @mdx-js/loader @mdx-js/react

# Theme support
npm install next-themes

# Types for MDX
npm install -D @types/mdx
```

### 3. Configure MDX

Create `next.config.mjs`:

```javascript
import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
```

Create `mdx-components.tsx` in project root:

```typescript
import type { MDXComponents } from 'mdx/types';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
  };
}
```

### 4. Configure TypeScript for MDX

Add to `tsconfig.json`:

```json
{
  "compilerOptions": {
    "strict": true
  },
  "include": ["**/*.mdx"]
}
```

### 5. Set Up Theme Provider

Create `src/components/theme-provider.tsx`:

```typescript
'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
```

Update `src/app/layout.tsx`:

```typescript
import { ThemeProvider } from '@/components/theme-provider';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

### 6. Create Content Directory

```bash
mkdir -p content/chapters
```

Create sample chapter `content/chapters/chapter-1.mdx`:

```mdx
---
id: 1
title: "Foundations of AI-Native Development"
summary: "Understand the core principles and paradigm shift"
order: 1
---

# Foundations of AI-Native Development

Welcome to the foundations of AI-Native Development...

## Understanding AI-Native Principles

AI-native development represents a fundamental shift in how we approach software creation...

## The Shift from Traditional to AI-Native Workflows

Traditional development workflows were designed for human-only teams...
```

### 7. Create Project Structure

```bash
# Create directories
mkdir -p src/components/ui
mkdir -p src/components/layout
mkdir -p src/components/book
mkdir -p src/lib
mkdir -p src/hooks

# Pages already created by Next.js in src/app/
```

## Project Structure

```
ai-native-book/
├── content/
│   └── chapters/
│       ├── chapter-1.mdx
│       ├── chapter-2.mdx
│       ├── chapter-3.mdx
│       ├── chapter-4.mdx
│       └── chapter-5.mdx
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx           # Home
│   │   ├── book/
│   │   │   └── page.tsx       # Book
│   │   ├── about/
│   │   │   └── page.tsx       # About
│   │   └── contact/
│   │       └── page.tsx       # Contact
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   ├── layout/
│   │   │   ├── header.tsx
│   │   │   └── footer.tsx
│   │   └── book/
│   │       ├── chapter-nav.tsx
│   │       ├── progress-bar.tsx
│   │       └── chapter-content.tsx
│   ├── hooks/
│   │   ├── use-reading-progress.ts
│   │   └── use-waitlist.ts
│   └── lib/
│       ├── utils.ts           # shadcn/ui utilities
│       ├── chapters.ts        # Chapter data utilities
│       └── waitlist.ts        # localStorage operations
├── next.config.mjs
├── mdx-components.tsx
├── tailwind.config.ts
└── tsconfig.json
```

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npx tsc --noEmit
```

## Deployment (Vercel)

### Option 1: Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 2: Git Integration

1. Push to GitHub
2. Import project at vercel.com/new
3. Vercel auto-detects Next.js settings
4. Deploy

## Key Implementation Notes

### Mobile-First CSS

Always use min-width breakpoints:

```css
/* Mobile first (default) */
.element { padding: 1rem; }

/* Tablet and up */
@media (min-width: 768px) {
  .element { padding: 2rem; }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .element { padding: 3rem; }
}
```

Or with Tailwind:

```tsx
<div className="p-4 md:p-8 lg:p-12">
```

### Dark Mode

Use Tailwind's `dark:` variant:

```tsx
<div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
```

### Intersection Observer for Progress

```typescript
const useReadingProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setProgress(Math.min(100, Math.max(0, progress)));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return progress;
};
```

### localStorage Waitlist

```typescript
const WAITLIST_KEY = 'waitlist_entries';

export function addToWaitlist(email: string): boolean {
  try {
    const entries = JSON.parse(localStorage.getItem(WAITLIST_KEY) || '[]');
    if (entries.some((e: { email: string }) => e.email === email)) {
      return false; // Already exists
    }
    entries.push({ email, timestamp: new Date().toISOString() });
    localStorage.setItem(WAITLIST_KEY, JSON.stringify(entries));
    return true;
  } catch {
    return false;
  }
}
```

## Verification Checklist

After setup, verify:

- [ ] `npm run dev` starts without errors
- [ ] Home page loads at `localhost:3000`
- [ ] Dark/light theme toggle works
- [ ] MDX content renders in Book page
- [ ] Mobile viewport looks correct (Chrome DevTools)
- [ ] All shadcn/ui components installed
- [ ] TypeScript strict mode enabled
- [ ] Tailwind CSS processing works

## Common Issues

### MDX Not Loading
- Ensure `mdx-components.tsx` is in project root
- Check `next.config.mjs` has MDX plugin configured
- Verify file extension is `.mdx` not `.md`

### Theme Flash on Load
- Add `suppressHydrationWarning` to `<html>` tag
- Ensure ThemeProvider has `disableTransitionOnChange`

### Tailwind Dark Mode Not Working
- Verify `darkMode: 'class'` in `tailwind.config.ts`
- Check ThemeProvider has `attribute="class"`

## Next Steps

1. Complete all 5 chapter MDX files
2. Implement Header with navigation
3. Build Book page with progress tracking
4. Style Home page hero section
5. Add About and Contact pages
6. Polish and deploy
