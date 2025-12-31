# Tasks: AI-Native Book Website

**Input**: Design documents from `/specs/001-ai-native-book-website/`
**Prerequisites**: plan.md (required), spec.md (required), data-model.md, contracts/client-api.ts, research.md, quickstart.md
**Branch**: `001-ai-native-book-website`
**Total Tasks**: 47

**Tests**: Not explicitly requested in specification - excluded per guidelines

**Organization**: Tasks grouped by user story for independent implementation and delivery

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[US#]**: Maps to user story from spec.md (US1=Book, US2=Home, US3=Waitlist, US4=About, US5=Theme)
- Exact file paths from plan.md structure

---

## Phase 1: Setup (Project Initialization)

**Purpose**: Create Next.js 15 project with all dependencies configured

- [x] T001 Create Next.js 15 project with App Router, TypeScript, Tailwind in project root
- [x] T002 Configure TypeScript strict mode in tsconfig.json (`strict: true`)
- [x] T003 [P] Initialize shadcn/ui with slate theme and CSS variables in project root
- [x] T004 [P] Install shadcn/ui components: button, card, form, input, navigation-menu, progress, scroll-area, switch
- [x] T005 [P] Install @next/mdx and @mdx-js/loader dependencies
- [x] T006 [P] Install next-themes package for theme management
- [x] T007 Configure @next/mdx in next.config.mjs with MDX support
- [x] T008 Create mdx-components.tsx in project root with useMDXComponents export
- [x] T009 Create folder structure: src/components/{ui,layout,home,book,contact}, src/hooks, src/lib, content/chapters

**Checkpoint**: `npm run dev` starts successfully, shadcn/ui components available

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that ALL user stories depend on

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T010 Create CSS variables for light/dark themes in src/app/globals.css
- [x] T011 Create ThemeProvider component in src/components/theme-provider.tsx wrapping next-themes
- [x] T012 Create root layout in src/app/layout.tsx with ThemeProvider, fonts, metadata
- [x] T013 [P] Create cn() utility function in src/lib/utils.ts for class merging
- [x] T014 [P] Create Chapter and Topic type definitions in src/lib/types.ts per contracts/client-api.ts
- [x] T015 Create chapter data loader in src/lib/chapters.ts to read MDX frontmatter

**Checkpoint**: Foundation ready - ThemeProvider works, types defined, chapter loader functional

---

## Phase 3: User Story 5 - Switch Visual Theme (Priority: P5)

**Goal**: Dark/light mode toggle with system preference detection and persistence

**Independent Test**: Click theme toggle, verify colors change, refresh browser, verify preference persists

**Why First**: Theme infrastructure is needed by all other user stories for proper styling

### Implementation for User Story 5

- [x] T016 [US5] Create ThemeToggle component in src/components/theme-toggle.tsx using shadcn Switch
- [x] T017 [US5] Add theme toggle to root layout, verify toggle works
- [x] T018 [US5] Configure system preference detection (prefers-color-scheme) in ThemeProvider
- [x] T019 [US5] Verify localStorage persistence of theme preference

**Checkpoint**: Theme toggle works on any page, persists across sessions, respects system preference

---

## Phase 4: User Story 1 - Read Book Content (Priority: P1) MVP

**Goal**: Full reading experience with 5 chapters, progress tracking, and TOC navigation

**Independent Test**: Navigate to /book, scroll through content, verify progress bar updates, click TOC items, verify smooth scroll and section highlighting

### Content for User Story 1

- [ ] T020 [P] [US1] Write Chapter 1 MDX in content/chapters/chapter-1.mdx (Foundations: 2 topics, 300-500 words each)
- [ ] T021 [P] [US1] Write Chapter 2 MDX in content/chapters/chapter-2.mdx (AI Collaboration: 2 topics)
- [ ] T022 [P] [US1] Write Chapter 3 MDX in content/chapters/chapter-3.mdx (Spec-Driven: 2 topics)
- [ ] T023 [P] [US1] Write Chapter 4 MDX in content/chapters/chapter-4.mdx (Quality/Testing: 2 topics)
- [ ] T024 [P] [US1] Write Chapter 5 MDX in content/chapters/chapter-5.mdx (Scaling: 2 topics)

### Components for User Story 1

- [ ] T025 [US1] Create useReadingProgress hook in src/hooks/use-reading-progress.ts with Intersection Observer
- [ ] T026 [US1] Create ProgressBar component in src/components/book/progress-bar.tsx using shadcn Progress
- [ ] T027 [US1] Create ChapterNav component in src/components/book/chapter-nav.tsx with TOC sidebar
- [ ] T028 [US1] Create ChapterContent component in src/components/book/chapter-content.tsx for MDX rendering
- [ ] T029 [US1] Build Book page in src/app/book/page.tsx integrating ChapterNav, ProgressBar, ChapterContent
- [ ] T030 [US1] Implement smooth scroll behavior for chapter/topic navigation clicks
- [ ] T031 [US1] Add current section highlighting in ChapterNav based on scroll position
- [ ] T032 [US1] Handle mobile layout with collapsible/overlay ChapterNav

**Checkpoint**: Book page fully functional - all 5 chapters render, progress bar accurate, TOC navigation works with smooth scroll

---

## Phase 5: User Story 2 - Discover and Preview Book (Priority: P2)

**Goal**: Compelling home page with hero section and chapter preview cards

**Independent Test**: Navigate to /, view hero section, see all 5 chapter cards, click CTA to navigate to /book

### Implementation for User Story 2

- [ ] T033 [P] [US2] Create HeroSection component in src/components/home/hero-section.tsx with title, tagline, CTA
- [ ] T034 [P] [US2] Create ChapterCard component in src/components/home/chapter-preview.tsx using shadcn Card
- [ ] T035 [US2] Build Home page in src/app/page.tsx with HeroSection and ChapterPreview grid
- [ ] T036 [US2] Add glassmorphism/gradient premium styling to home page components
- [ ] T037 [US2] Ensure mobile responsiveness for home page (320px and up)

**Checkpoint**: Home page complete - hero visible, 5 chapter cards displayed, CTA links to /book

---

## Phase 6: User Story 4 - Learn About Author (Priority: P4)

**Goal**: About page with author biography and vision statement

**Independent Test**: Navigate to /about, verify bio and vision content displays correctly

### Implementation for User Story 4

- [ ] T038 [US4] Build About page in src/app/about/page.tsx with author bio section
- [ ] T039 [US4] Add author vision statement section to About page
- [ ] T040 [US4] Style About page with premium design consistent with site aesthetics

**Checkpoint**: About page complete with bio and vision

---

## Phase 7: User Story 3 - Join Waitlist (Priority: P3)

**Goal**: Contact page with email waitlist form saving to localStorage

**Independent Test**: Navigate to /contact, enter email, submit, verify localStorage has entry, verify success message

### Implementation for User Story 3

- [ ] T041 [US3] Create waitlist localStorage utilities in src/lib/waitlist.ts (addEmail, hasEmail, getAll)
- [ ] T042 [US3] Create useWaitlist hook in src/hooks/use-waitlist.ts
- [ ] T043 [US3] Create WaitlistForm component in src/components/contact/waitlist-form.tsx with validation
- [ ] T044 [US3] Build Contact page in src/app/contact/page.tsx with WaitlistForm
- [ ] T045 [US3] Add success/error feedback UI to WaitlistForm
- [ ] T046 [US3] Handle returning visitors (show already signed up message if email exists)

**Checkpoint**: Contact page complete - form validates, saves to localStorage, shows appropriate feedback

---

## Phase 8: Layout & Navigation (Cross-Cutting)

**Purpose**: Persistent header/footer accessible from all pages

- [ ] T047 Create Header component in src/components/layout/header.tsx with NavigationMenu + ThemeToggle
- [ ] T048 Create Footer component in src/components/layout/footer.tsx
- [ ] T049 Add Header and Footer to root layout in src/app/layout.tsx
- [ ] T050 Implement responsive mobile menu in Header (hamburger menu)
- [ ] T051 Add active route highlighting to navigation links

**Checkpoint**: Navigation works across all pages, mobile menu functional, theme toggle in header

---

## Phase 9: Polish & Deployment

**Purpose**: Production readiness and deployment

- [ ] T052 Run Lighthouse audit on all pages, fix performance issues
- [ ] T053 Verify WCAG AA compliance (contrast, focus indicators, keyboard nav)
- [ ] T054 [P] Test all breakpoints: 320px, 768px, 1024px, 1440px, 4K
- [ ] T055 [P] Cross-browser testing: Chrome, Firefox, Safari, Edge
- [ ] T056 Optimize images with next/image, configure next/font for fonts
- [ ] T057 Deploy to Vercel via Git integration
- [ ] T058 Verify live site functionality and performance

**Checkpoint**: Site live on Vercel with Lighthouse 90+ mobile, all features working

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1: Setup ─────────────────────┐
                                    │
Phase 2: Foundational ──────────────┤ BLOCKS all user stories
                                    │
Phase 3: US5 Theme ─────────────────┤ Provides theming for all pages
                                    │
        ┌───────────────────────────┴───────────────────────────┐
        │                           │                           │
        ▼                           ▼                           ▼
Phase 4: US1 Book (MVP)     Phase 5: US2 Home          Phase 6: US4 About
        │                           │                           │
        └───────────────────────────┼───────────────────────────┘
                                    │
                                    ▼
                          Phase 7: US3 Contact
                                    │
                                    ▼
                          Phase 8: Layout/Nav
                                    │
                                    ▼
                          Phase 9: Polish/Deploy
```

### User Story Dependencies

| Story | Depends On | Can Parallelize With |
|-------|------------|---------------------|
| US5 (Theme) | Foundational | None - do first |
| US1 (Book) | Theme | US2, US4 (after Theme) |
| US2 (Home) | Theme | US1, US4 (after Theme) |
| US4 (About) | Theme | US1, US2 (after Theme) |
| US3 (Contact) | None specific | After US1 for full testing |

### Within User Story 1 (Book)

1. MDX content files (T020-T024) can all run in parallel
2. Hook before components (T025 before T026-T028)
3. Components before page integration (T026-T028 before T029)
4. Page before polish tasks (T029 before T030-T032)

### Parallel Opportunities

**Setup Phase (can run together):**
```
T003 + T004 + T005 + T006 (all independent installs)
```

**US1 Content (can run together):**
```
T020 + T021 + T022 + T023 + T024 (5 MDX files, no dependencies)
```

**US2 Components (can run together):**
```
T033 + T034 (HeroSection + ChapterCard)
```

**Polish Phase (can run together):**
```
T054 + T055 (breakpoint testing + browser testing)
```

---

## Parallel Example: User Story 1 Content

```bash
# Launch all chapter content tasks in parallel:
Task: "Write Chapter 1 MDX in content/chapters/chapter-1.mdx"
Task: "Write Chapter 2 MDX in content/chapters/chapter-2.mdx"
Task: "Write Chapter 3 MDX in content/chapters/chapter-3.mdx"
Task: "Write Chapter 4 MDX in content/chapters/chapter-4.mdx"
Task: "Write Chapter 5 MDX in content/chapters/chapter-5.mdx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: US5 Theme (needed for styling)
4. Complete Phase 4: US1 Book
5. **STOP and VALIDATE**: Test Book page independently
6. Add minimal nav to access Book page
7. Deploy MVP - core reading experience works!

### Incremental Delivery

| Increment | User Stories | Value Delivered |
|-----------|--------------|-----------------|
| MVP | Setup + Foundation + US5 + US1 | Core reading experience |
| +Home | + US2 | Discovery and acquisition |
| +About | + US4 | Author credibility |
| +Contact | + US3 | Audience building |
| Full | + Layout + Polish | Production-ready site |

### Suggested MVP Scope

**Minimum Viable Product = Phases 1-4 (Setup + Foundation + Theme + Book)**

Delivers:
- All 5 chapters readable
- Progress tracking
- Chapter navigation
- Dark/light mode
- Value: Complete educational content experience

---

## Task Summary

| Phase | Task Count | Parallel Tasks |
|-------|------------|----------------|
| 1. Setup | 9 | 4 |
| 2. Foundational | 6 | 2 |
| 3. US5 Theme | 4 | 0 |
| 4. US1 Book | 13 | 5 |
| 5. US2 Home | 5 | 2 |
| 6. US4 About | 3 | 0 |
| 7. US3 Contact | 6 | 0 |
| 8. Layout/Nav | 5 | 0 |
| 9. Polish | 7 | 2 |
| **Total** | **58** | **15** |

### Tasks per User Story

| User Story | Task Count | Priority |
|------------|------------|----------|
| US1 (Book) | 13 | P1 - MVP |
| US2 (Home) | 5 | P2 |
| US3 (Waitlist) | 6 | P3 |
| US4 (About) | 3 | P4 |
| US5 (Theme) | 4 | P5 (but done first) |

---

## Notes

- [P] tasks = different files, no dependencies - safe to parallelize
- [US#] label maps task to user story for traceability
- Each user story is independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- US5 (Theme) is done before other stories because styling depends on it
- Content tasks (T020-T024) are great parallelization candidates
