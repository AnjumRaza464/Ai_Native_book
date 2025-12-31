# Research: AI-Native Book Website

**Date**: 2026-01-01
**Branch**: `001-ai-native-book-website`
**Status**: Complete

## Technology Decisions

### 1. Framework Selection

**Decision**: Next.js 15 with App Router

**Rationale**:
- Native MDX support via `@next/mdx` or `next-mdx-remote`
- App Router provides React Server Components for optimal performance
- Built-in static export capability for fast deployment
- Vercel integration for seamless deployment (free tier compatible)
- Constitution mandates Next.js 15 with App Router (Project Constraints)

**Alternatives Considered**:
| Alternative | Rejected Because |
|-------------|------------------|
| Astro | Not specified in constitution; less React ecosystem integration |
| Remix | No static export; requires server runtime |
| Pages Router | Legacy approach; App Router is the future of Next.js |

---

### 2. Styling Solution

**Decision**: Tailwind CSS + shadcn/ui

**Rationale**:
- Constitution mandates: "Tailwind CSS is the sole styling solution"
- Constitution mandates: "Zero external UI libraries except shadcn/ui and Tailwind CSS"
- shadcn/ui provides accessible, customizable components without adding bundle weight
- Supports mobile-first design with responsive utilities
- Built-in dark mode support via CSS variables and `dark:` variant

**Alternatives Considered**:
| Alternative | Rejected Because |
|-------------|------------------|
| CSS Modules | Constitution explicitly excludes "no CSS modules" |
| styled-components | Constitution explicitly excludes |
| Chakra UI | Constitution prohibits additional UI frameworks |

---

### 3. MDX Configuration

**Decision**: `@next/mdx` with static content files in `/content/chapters/`

**Rationale**:
- Constitution III: "Chapter content MUST reside in `/content/chapters/` directory"
- `@next/mdx` provides first-class Next.js integration
- Allows embedded React components for interactive elements
- Content updates don't require code changes (constitution requirement)
- Static generation ensures fast page loads

**Implementation Approach**:
- Each chapter is a separate MDX file: `/content/chapters/chapter-1.mdx`
- Topics are H2 sections within each chapter file
- Custom MDX components for code blocks, callouts, emphasis
- Frontmatter for chapter metadata (title, order, summary)

**Alternatives Considered**:
| Alternative | Rejected Because |
|-------------|------------------|
| `next-mdx-remote` | Extra runtime overhead; `@next/mdx` sufficient for static content |
| Contentlayer | Additional dependency; simpler approach preferred |
| Plain React components | Violates constitution III (MDX requirement) |

---

### 4. Theme Implementation

**Decision**: `next-themes` library with CSS variables

**Rationale**:
- Constitution IV: Theme must persist, respect system preference, be accessible
- `next-themes` handles SSR hydration correctly (no flash)
- Works seamlessly with Tailwind CSS `dark:` classes
- Minimal bundle impact (~1KB)
- Provides system preference detection out of the box

**Implementation Approach**:
- ThemeProvider wraps app in root layout
- CSS variables defined in globals.css for light/dark tokens
- Toggle component using shadcn/ui Switch or custom button
- localStorage persistence handled automatically by next-themes

**Alternatives Considered**:
| Alternative | Rejected Because |
|-------------|------------------|
| Custom React context | Reinventing the wheel; SSR hydration issues |
| Tailwind darkMode: 'media' | No manual toggle; doesn't meet FR-027 requirement |

---

### 5. Scroll Progress Tracking

**Decision**: Intersection Observer API + React hooks

**Rationale**:
- Native browser API (no dependencies)
- Performant (passive observation, no scroll event spam)
- Constitution V: Performance first (no heavy libraries)
- Spec dependency: "Intersection Observer API (for progress tracking)"

**Implementation Approach**:
- Custom `useReadingProgress` hook
- Observe chapter/topic headings to track current section
- Calculate overall progress from scroll position relative to content height
- Debounced updates for smooth progress bar animation

**Alternatives Considered**:
| Alternative | Rejected Because |
|-------------|------------------|
| Scroll event listeners | Performance impact; violates constitution V |
| react-intersection-observer | Additional dependency; native API sufficient |

---

### 6. Waitlist Storage

**Decision**: localStorage with JSON serialization

**Rationale**:
- Spec explicitly states "save to localStorage" (FR-019)
- Non-goal: No backend or database
- Simple, no external dependencies
- Sufficient for MVP waitlist functionality

**Implementation Approach**:
- Key: `waitlist_entries`
- Value: JSON array of `{ email: string, timestamp: string }`
- Validate before adding (prevent duplicates)
- Try-catch for localStorage unavailability (graceful degradation)

**Data Structure**:
```typescript
interface WaitlistEntry {
  email: string;
  timestamp: string; // ISO 8601
}
```

---

### 7. Deployment Platform

**Decision**: Vercel Free Tier

**Rationale**:
- Constitution: "Vercel free tier is the deployment target"
- Native Next.js integration (Vercel created Next.js)
- Automatic HTTPS, CDN, and preview deployments
- Supports static export and edge functions
- Enables "deployed within 30 minutes" success criteria (SC-009)

**Deployment Configuration**:
- `output: 'export'` for static site generation (optional; can use default)
- Automatic builds from Git push
- No server runtime required

---

### 8. Performance Optimization

**Decision**: Static generation + Image optimization + Font optimization

**Rationale**:
- Constitution V: FCP < 1.5s, Lighthouse 90+, JS bundle < 150KB
- SC-003: Lighthouse performance 90+ on mobile

**Implementation Approach**:
- All pages statically generated at build time
- `next/image` for automatic image optimization
- `next/font` for self-hosted fonts (no external requests)
- Dynamic imports for non-critical components
- CSS purging via Tailwind (only used classes in bundle)

---

### 9. Accessibility Implementation

**Decision**: shadcn/ui primitives + custom ARIA attributes

**Rationale**:
- Constitution VI: 100% accessibility compliance
- shadcn/ui built on Radix primitives (WCAG compliant)
- SC-010: WCAG AA contrast (4.5:1)

**Implementation Approach**:
- All interactive elements use shadcn/ui (accessible by default)
- Custom focus ring styles for visibility
- Skip links for keyboard navigation
- ARIA live regions for progress bar updates
- Semantic HTML (nav, main, article, section)

---

## Component Architecture

### Core Components

| Component | Purpose | shadcn/ui Base |
|-----------|---------|----------------|
| `Header` | Persistent navigation, theme toggle | NavigationMenu, Button |
| `Footer` | Site footer with links | - |
| `ThemeToggle` | Dark/light mode switch | Switch or Button |
| `ProgressBar` | Reading progress indicator | Progress |
| `ChapterNav` | Book table of contents sidebar | ScrollArea, NavigationMenu |
| `WaitlistForm` | Email signup form | Form, Input, Button |
| `ChapterContent` | MDX chapter renderer | Card, Typography |
| `HeroSection` | Home page hero | Button |
| `ChapterCard` | Chapter preview on home | Card |

### Page Structure

```
app/
├── layout.tsx          # Root layout with ThemeProvider, Header, Footer
├── page.tsx            # Home page
├── book/
│   └── page.tsx        # Book page with all chapters
├── about/
│   └── page.tsx        # About page
└── contact/
    └── page.tsx        # Contact page with waitlist form
```

---

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| MDX processing slow | Static generation at build time; no runtime MDX parsing |
| Theme flash on load | next-themes with `suppressHydrationWarning` |
| Large content bundle | Code splitting; lazy load below-fold chapters |
| localStorage full | Try-catch with user feedback; limit entries |
| Mobile scroll performance | CSS scroll-behavior instead of JS; Intersection Observer |

---

## Constitution Compliance Matrix

| Principle | Implementation | Status |
|-----------|---------------|--------|
| I. Minimal Dependencies | Only shadcn/ui + Tailwind + next-themes | ✅ |
| II. Mobile-First | Tailwind min-width breakpoints; 44px touch targets | ✅ |
| III. MDX Architecture | /content/chapters/ with @next/mdx | ✅ |
| IV. Theme Accessibility | next-themes + localStorage + prefers-color-scheme | ✅ |
| V. Performance First | Static gen, next/image, next/font, <150KB JS | ✅ |
| VI. Full Accessibility | shadcn/ui + ARIA + keyboard nav + focus rings | ✅ |
