<!--
  SYNC IMPACT REPORT
  ==================
  Version change: 0.0.0 → 1.0.0 (MAJOR - initial constitution ratification)

  Added principles:
    - I. Minimal Dependencies
    - II. Mobile-First Design
    - III. MDX Content Architecture
    - IV. Theme Accessibility
    - V. Performance First
    - VI. Full Accessibility

  Added sections:
    - Technical Standards
    - Project Constraints
    - Governance

  Removed sections: None (initial version)

  Templates requiring updates:
    ✅ .specify/templates/plan-template.md - No updates needed (generic structure)
    ✅ .specify/templates/spec-template.md - No updates needed (generic structure)
    ✅ .specify/templates/tasks-template.md - No updates needed (generic structure)

  Follow-up TODOs: None
-->

# AI-Native Driven Development Book Website Constitution

## Core Principles

### I. Minimal Dependencies

Zero external UI libraries are permitted except shadcn/ui and Tailwind CSS.

- All UI components MUST be built using only shadcn/ui primitives and Tailwind CSS utilities
- No additional UI frameworks (e.g., Material UI, Chakra, Ant Design) are allowed
- Custom components MUST extend shadcn/ui patterns rather than introducing new dependencies
- Any proposed dependency addition MUST be justified with a constitution amendment

**Rationale**: Minimizing dependencies reduces bundle size, attack surface, and maintenance burden while ensuring consistent design language.

### II. Mobile-First Design

All interfaces MUST follow mobile-first responsive design with glassmorphism and gradient aesthetics.

- CSS breakpoints MUST start from mobile and scale up (min-width, not max-width)
- Glassmorphism effects (backdrop-blur, transparency) MUST gracefully degrade on unsupported browsers
- Gradient designs MUST maintain WCAG 2.1 AA contrast ratios
- Touch targets MUST be at least 44×44px on mobile viewports

**Rationale**: Mobile-first ensures core functionality works everywhere; premium visual design establishes brand identity.

### III. MDX Content Architecture

All book content MUST be authored in MDX format for maintainability and future extensibility.

- Chapter content MUST reside in `/content/chapters/` directory
- Each chapter MUST be a standalone MDX file or directory with index.mdx
- MDX files MUST support embedded React components for interactive elements
- Content updates MUST NOT require code changes outside `/content/` directory

**Rationale**: MDX separates content from presentation, enabling non-technical authors to update book content.

### IV. Theme Accessibility

Dark/Light mode toggle MUST be provided with system preference detection.

- Theme state MUST persist across sessions (localStorage or cookie)
- System preference (prefers-color-scheme) MUST be respected as default
- Theme toggle MUST be keyboard accessible and announced to screen readers
- Both themes MUST meet WCAG 2.1 AA contrast requirements

**Rationale**: User preference for light/dark mode is a baseline accessibility and UX expectation.

### V. Performance First

First Contentful Paint (FCP) MUST be under 1.5 seconds on 3G connections.

- Total JavaScript bundle MUST NOT exceed 150KB (excluding images)
- Images MUST use next/image with automatic optimization
- All above-the-fold content MUST be statically generated or server-rendered
- Third-party scripts MUST be deferred or loaded after user interaction
- Lighthouse Performance score MUST be ≥90 on mobile

**Rationale**: Fast load times directly impact user engagement and SEO for content-focused sites.

### VI. Full Accessibility

100% accessibility compliance with ARIA standards and keyboard navigation.

- All interactive elements MUST have visible focus indicators
- All images MUST have meaningful alt text or role="presentation"
- Navigation MUST be fully operable via keyboard (Tab, Enter, Escape, Arrow keys)
- Screen reader announcements MUST be provided for dynamic content changes
- WCAG 2.1 AA compliance is MANDATORY; AAA is RECOMMENDED where feasible

**Rationale**: Accessibility is a legal requirement in many jurisdictions and expands potential audience.

## Technical Standards

TypeScript strict mode and component reusability are mandatory development standards.

- `strict: true` MUST be enabled in tsconfig.json with no escape hatches
- All components MUST be typed with explicit prop interfaces (no `any` types)
- Components MUST be designed for reuse across pages (DRY principle)
- Shared utilities MUST reside in dedicated `/lib/` or `/utils/` directories
- All exports MUST have JSDoc comments describing purpose and usage

## Project Constraints

The project scope is strictly limited to ensure focused delivery.

- **Pages**: Exactly 4 pages: Home, Book, About, Contact
- **Content Structure**: Book consists of 5 chapters × 2 topics each (10 total topics)
- **Deployment**: Vercel free tier is the deployment target
- **Framework**: Next.js 15 with App Router is the required framework
- **Styling**: Tailwind CSS is the sole styling solution (no CSS modules, styled-components, etc.)

## Governance

This constitution supersedes all other development practices and guidelines.

- **Amendment Process**: Any change to this constitution MUST be proposed via PR with justification, reviewed by project stakeholders, and documented with version increment
- **Versioning**: Constitution follows Semantic Versioning (MAJOR.MINOR.PATCH)
  - MAJOR: Principle removal, redefinition, or backward-incompatible governance change
  - MINOR: New principle or section added, or material expansion of guidance
  - PATCH: Clarifications, wording fixes, non-semantic refinements
- **Compliance Review**: All PRs MUST include a Constitution Compliance checklist verifying adherence to each applicable principle
- **Complexity Justification**: Any deviation from "simplest solution" MUST be documented with rationale in the PR description

**Version**: 1.0.0 | **Ratified**: 2026-01-01 | **Last Amended**: 2026-01-01
