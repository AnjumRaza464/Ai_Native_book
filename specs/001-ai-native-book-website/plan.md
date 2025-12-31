# Implementation Plan: AI-Native Book Website

**Branch**: `001-ai-native-book-website` | **Date**: 2026-01-01 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-ai-native-book-website/spec.md`

## Summary

Build a premium book website for "AI-Native-Driven Development" featuring 5 chapters with 2 topics each, deployed as a static Next.js 15 site with App Router, Tailwind CSS, shadcn/ui components, and MDX content. Includes smooth scroll navigation, reading progress tracking, dark mode, and waitlist form with localStorage persistence.

## Technical Context

**Language/Version**: TypeScript 5.x with strict mode enabled
**Framework**: Next.js 15 with App Router
**Primary Dependencies**:
- Tailwind CSS (styling)
- shadcn/ui (component library)
- @next/mdx (MDX processing)
- next-themes (theme management)

**Storage**: localStorage (waitlist entries, theme preference)
**Testing**: Vitest + React Testing Library (if added), manual Lighthouse audits
**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge - last 2 versions)
**Project Type**: Web application (static site)
**Performance Goals**:
- Lighthouse 90+ mobile
- FCP < 1.5s on 3G
- JS bundle < 150KB

**Constraints**:
- Vercel free tier deployment
- No backend/database
- No authentication
- Static content only

**Scale/Scope**:
- 4 pages (Home, Book, About, Contact)
- 5 chapters × 2 topics = 10 content sections

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Requirement | Plan Compliance | Status |
|-----------|-------------|-----------------|--------|
| I. Minimal Dependencies | Only shadcn/ui + Tailwind allowed | Using only shadcn/ui, Tailwind, next-themes | ✅ PASS |
| II. Mobile-First Design | min-width breakpoints, 44px touch targets, glassmorphism | Tailwind mobile-first utilities, shadcn/ui accessible | ✅ PASS |
| III. MDX Architecture | Content in `/content/chapters/`, standalone MDX files | Using @next/mdx with /content/chapters/*.mdx | ✅ PASS |
| IV. Theme Accessibility | Persist, system preference, keyboard accessible, WCAG AA | next-themes + shadcn/ui accessible components | ✅ PASS |
| V. Performance First | FCP < 1.5s, JS < 150KB, Lighthouse 90+ | Static generation, optimized images/fonts | ✅ PASS |
| VI. Full Accessibility | Focus indicators, alt text, keyboard nav, WCAG AA | shadcn/ui built on Radix primitives | ✅ PASS |

**Gate Status**: ✅ PASSED - All principles satisfied

## Project Structure

### Documentation (this feature)

```text
specs/001-ai-native-book-website/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # Technology decisions
├── data-model.md        # Data structures
├── quickstart.md        # Developer setup guide
├── contracts/
│   └── client-api.ts    # TypeScript interfaces
├── checklists/
│   └── requirements.md  # Spec quality checklist
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
ai-native-book/
├── content/
│   └── chapters/
│       ├── chapter-1.mdx      # Foundations of AI-Native Development
│       ├── chapter-2.mdx      # Designing for AI Collaboration
│       ├── chapter-3.mdx      # Specification-Driven Development
│       ├── chapter-4.mdx      # Quality and Testing
│       └── chapter-5.mdx      # Scaling AI-Native Practices
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Root layout (ThemeProvider, Header, Footer)
│   │   ├── page.tsx           # Home page
│   │   ├── globals.css        # Global styles + CSS variables
│   │   ├── book/
│   │   │   └── page.tsx       # Book reading page
│   │   ├── about/
│   │   │   └── page.tsx       # Author bio page
│   │   └── contact/
│   │       └── page.tsx       # Waitlist form page
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── form.tsx
│   │   │   ├── input.tsx
│   │   │   ├── navigation-menu.tsx
│   │   │   ├── progress.tsx
│   │   │   ├── scroll-area.tsx
│   │   │   └── switch.tsx
│   │   ├── layout/
│   │   │   ├── header.tsx     # Site header with nav + theme toggle
│   │   │   └── footer.tsx     # Site footer
│   │   ├── home/
│   │   │   ├── hero-section.tsx
│   │   │   └── chapter-preview.tsx
│   │   ├── book/
│   │   │   ├── chapter-nav.tsx      # TOC sidebar
│   │   │   ├── progress-bar.tsx     # Reading progress
│   │   │   └── chapter-content.tsx  # MDX renderer
│   │   ├── contact/
│   │   │   └── waitlist-form.tsx
│   │   └── theme-toggle.tsx
│   ├── hooks/
│   │   ├── use-reading-progress.ts
│   │   └── use-waitlist.ts
│   └── lib/
│       ├── utils.ts           # shadcn/ui cn() utility
│       ├── chapters.ts        # Chapter data loader
│       └── waitlist.ts        # localStorage operations
├── public/
│   └── images/                # Static images
├── next.config.mjs            # MDX configuration
├── mdx-components.tsx         # Custom MDX components
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

**Structure Decision**: Web application structure using Next.js App Router conventions. Content separated from code in `/content/` directory per constitution. Components organized by feature (layout, home, book, contact) with shared UI components from shadcn/ui.

## Implementation Phases

### Phase 1: Project Setup + Foundation

**Goal**: Working Next.js project with Tailwind, shadcn/ui, MDX, and theme support

**Tasks**:
1. Create Next.js 15 project with TypeScript + Tailwind
2. Initialize shadcn/ui with required components
3. Configure @next/mdx for MDX processing
4. Set up next-themes with ThemeProvider
5. Create basic folder structure
6. Configure TypeScript strict mode
7. Set up CSS variables for light/dark themes

**Deliverables**:
- `npm run dev` starts successfully
- Theme toggle switches between light/dark
- Sample MDX file renders

---

### Phase 2: Layout + Navigation

**Goal**: Persistent header/footer with working navigation

**Tasks**:
1. Build Header component with NavigationMenu
2. Implement responsive mobile menu
3. Create Footer component
4. Add theme toggle to header
5. Implement active route highlighting
6. Ensure keyboard navigation works

**Deliverables**:
- Header visible on all pages
- Navigation links work
- Mobile menu works
- Theme toggle persists preference

---

### Phase 3: Home Page

**Goal**: Compelling landing page with hero and chapter preview

**Tasks**:
1. Create HeroSection with title, tagline, CTA
2. Build ChapterPreview cards showing all 5 chapters
3. Implement glassmorphism/gradient aesthetics
4. Ensure mobile responsiveness
5. Add CTA linking to Book page

**Deliverables**:
- Hero section with CTA button
- 5 chapter preview cards
- Premium visual design
- Mobile-first layout

---

### Phase 4: Book Page (Core Feature)

**Goal**: Full reading experience with progress tracking and navigation

**Tasks**:
1. Create chapter content loader from MDX files
2. Build ChapterNav sidebar with TOC
3. Implement useReadingProgress hook with Intersection Observer
4. Create ProgressBar component
5. Add smooth scroll on chapter/topic click
6. Highlight current section in navigation
7. Handle mobile layout (collapsible nav)

**Deliverables**:
- All 5 chapters render with content
- Progress bar updates on scroll
- TOC navigation with smooth scroll
- Current section highlighted
- Mobile-friendly design

---

### Phase 5: About + Contact Pages

**Goal**: Complete remaining pages

**Tasks**:
1. Build About page with author bio and vision
2. Create Contact page layout
3. Implement WaitlistForm with validation
4. Add localStorage persistence for waitlist
5. Show success/error feedback
6. Handle returning visitors (already signed up)

**Deliverables**:
- About page with content
- Working waitlist form
- Email validation
- Success confirmation
- localStorage persistence

---

### Phase 6: Content Creation

**Goal**: Write all 5 chapters with 2 topics each

**Tasks**:
1. Write Chapter 1: Foundations (2 topics)
2. Write Chapter 2: AI Collaboration (2 topics)
3. Write Chapter 3: Spec-Driven Development (2 topics)
4. Write Chapter 4: Quality & Testing (2 topics)
5. Write Chapter 5: Scaling Practices (2 topics)
6. Add code examples and callouts where appropriate

**Deliverables**:
- 5 complete MDX files
- 300-500 words per topic
- Consistent formatting
- Educational value

---

### Phase 7: Polish + Deploy

**Goal**: Production-ready site deployed to Vercel

**Tasks**:
1. Run Lighthouse audit, fix issues
2. Verify WCAG AA compliance
3. Test all breakpoints (320px to 4K)
4. Cross-browser testing
5. Performance optimization (images, fonts)
6. Deploy to Vercel
7. Verify live site

**Deliverables**:
- Lighthouse 90+ mobile
- All features working
- Live URL on Vercel
- Deployment under 30 minutes

---

## Component Specifications

| Component | shadcn/ui Base | Key Props |
|-----------|----------------|-----------|
| Header | NavigationMenu | activeRoute |
| Footer | - | - |
| ThemeToggle | Switch/Button | - |
| HeroSection | Button | title, tagline, ctaText, ctaHref |
| ChapterCard | Card | chapter, topics |
| ChapterNav | ScrollArea, NavigationMenu | toc, activeChapter, activeTopic |
| ProgressBar | Progress | percentage, showLabel |
| ChapterContent | - | mdxContent |
| WaitlistForm | Form, Input, Button | onSuccess, onError |

## Hooks Specifications

| Hook | Purpose | Returns |
|------|---------|---------|
| useReadingProgress | Track scroll position and current section | { progress, currentChapter, currentTopic, scrollTo } |
| useWaitlist | Manage waitlist localStorage operations | { addEmail, hasEmail, getCount } |

## Risk Mitigation

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| MDX build errors | Medium | High | Test MDX early in Phase 1; validate frontmatter |
| Theme flash | Low | Medium | Use suppressHydrationWarning + next-themes |
| Mobile scroll jank | Medium | Medium | Use CSS scroll-behavior; passive listeners |
| localStorage quota | Low | Low | Try-catch with user feedback |
| Lighthouse < 90 | Medium | High | Optimize images, lazy load, minimize JS |

## Success Criteria Mapping

| Success Criteria | Implementation | Verification |
|------------------|----------------|--------------|
| SC-001: Chapter nav < 2s | CSS scroll-behavior: smooth | Manual timing |
| SC-002: Progress bar accuracy ±5% | Intersection Observer + scroll calc | Visual verification |
| SC-003: Lighthouse 90+ | Static gen, optimized assets | Lighthouse CLI |
| SC-004: Form submit < 1s | Client-side localStorage | Manual timing |
| SC-005: Theme toggle < 100ms | CSS variables, no transitions | DevTools timing |
| SC-006: Mobile usable | Tailwind responsive, 44px targets | Mobile testing |
| SC-007: All 10 topics accessible | MDX content complete | Content review |
| SC-008: Premium design | Glassmorphism, gradients, polish | Visual review |
| SC-009: Deploy < 30 min | Vercel Git integration | Time tracking |
| SC-010: Dark mode WCAG AA | 4.5:1 contrast ratios | Contrast checker |

## Complexity Tracking

> No violations requiring justification. All constitution principles satisfied with standard implementations.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | - | - |
