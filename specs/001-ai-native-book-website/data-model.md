# Data Model: AI-Native Book Website

**Date**: 2026-01-01
**Branch**: `001-ai-native-book-website`

## Overview

This document defines the data structures for the AI-Native Book Website. All data is either static (MDX content) or client-side (localStorage). No backend database is used.

---

## Entities

### 1. Chapter

Represents a major section of the book containing 2 topics.

**Source**: MDX frontmatter in `/content/chapters/chapter-{n}.mdx`

```typescript
interface Chapter {
  /** Unique identifier (1-5) */
  id: number;

  /** Chapter title for display */
  title: string;

  /** Short description for previews */
  summary: string;

  /** Display order (matches id for this project) */
  order: number;

  /** Topics contained in this chapter */
  topics: Topic[];
}
```

**Example Frontmatter**:
```yaml
---
id: 1
title: "Foundations of AI-Native Development"
summary: "Understand the core principles and paradigm shift to AI-native workflows"
order: 1
---
```

**Validation Rules**:
- `id` must be integer 1-5
- `title` required, max 100 characters
- `summary` required, max 200 characters
- `order` must equal `id` (invariant for this project)
- Must contain exactly 2 topics (H2 sections in MDX)

---

### 2. Topic

A subsection within a chapter covering a specific concept.

**Source**: H2 headings within chapter MDX files

```typescript
interface Topic {
  /** Topic identifier (e.g., "1.1", "1.2") */
  id: string;

  /** Topic title */
  title: string;

  /** Reference to parent chapter */
  chapterId: number;

  /** Slug for anchor links */
  slug: string;
}
```

**Derived from MDX**:
```mdx
## Understanding AI-Native Principles
```
→ `{ id: "1.1", title: "Understanding AI-Native Principles", chapterId: 1, slug: "understanding-ai-native-principles" }`

**Validation Rules**:
- `id` format: `{chapterId}.{topicIndex}` (e.g., "1.1", "1.2")
- `title` required, max 100 characters
- `slug` auto-generated from title (lowercase, hyphenated)
- Each chapter must have exactly 2 topics

---

### 3. TableOfContents

Aggregated structure for navigation, derived at build time.

```typescript
interface TableOfContents {
  chapters: ChapterTocEntry[];
}

interface ChapterTocEntry {
  id: number;
  title: string;
  slug: string;
  topics: TopicTocEntry[];
}

interface TopicTocEntry {
  id: string;
  title: string;
  slug: string;
}
```

**Generation**: Built from all chapter MDX frontmatter + H2 headings at build time.

---

### 4. WaitlistEntry

User email submission stored in localStorage.

**Source**: Contact page form submission

```typescript
interface WaitlistEntry {
  /** User's email address */
  email: string;

  /** Submission timestamp in ISO 8601 format */
  timestamp: string;
}
```

**localStorage Key**: `waitlist_entries`

**localStorage Value**: `WaitlistEntry[]` serialized as JSON

**Validation Rules**:
- `email` must be valid email format (RFC 5322 basic)
- `email` must be unique (no duplicate submissions)
- `timestamp` auto-generated on submission

**Example**:
```json
[
  { "email": "user@example.com", "timestamp": "2026-01-01T12:00:00.000Z" }
]
```

---

### 5. ThemePreference

User's selected visual theme stored in localStorage.

**Source**: Theme toggle interaction

```typescript
type ThemePreference = 'light' | 'dark' | 'system';
```

**localStorage Key**: `theme` (managed by next-themes)

**Behavior**:
- `'system'`: Follows `prefers-color-scheme` media query
- `'light'`: Always light mode
- `'dark'`: Always dark mode

---

### 6. ReadingProgress

Current reading position (not persisted; runtime only).

```typescript
interface ReadingProgress {
  /** Current chapter being read (1-5) */
  currentChapter: number;

  /** Current topic being read (e.g., "2.1") */
  currentTopic: string | null;

  /** Overall progress through book (0-100) */
  percentage: number;
}
```

**Calculation**:
- `currentChapter`: Determined by which chapter heading is in viewport
- `currentTopic`: Determined by which topic H2 is in viewport
- `percentage`: `(scrollTop / (scrollHeight - clientHeight)) * 100`

---

## Data Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                        BUILD TIME                                │
├─────────────────────────────────────────────────────────────────┤
│  /content/chapters/*.mdx                                        │
│         │                                                        │
│         ▼                                                        │
│  ┌─────────────────┐                                            │
│  │  @next/mdx      │ ──────▶ Static HTML pages                  │
│  │  processing     │                                            │
│  └─────────────────┘                                            │
│         │                                                        │
│         ▼                                                        │
│  ┌─────────────────┐                                            │
│  │ TOC Generation  │ ──────▶ chapters.json (or inline data)     │
│  └─────────────────┘                                            │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                        RUNTIME (Client)                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐    │
│  │ Theme Toggle │     │  Scroll      │     │  Waitlist    │    │
│  │              │     │  Events      │     │  Form        │    │
│  └──────┬───────┘     └──────┬───────┘     └──────┬───────┘    │
│         │                    │                    │             │
│         ▼                    ▼                    ▼             │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐    │
│  │ localStorage │     │  Intersection │     │ localStorage │    │
│  │  "theme"     │     │  Observer     │     │ "waitlist_   │    │
│  │              │     │              │     │  entries"    │    │
│  └──────────────┘     └──────┬───────┘     └──────────────┘    │
│                              │                                  │
│                              ▼                                  │
│                       ┌──────────────┐                         │
│                       │ Progress Bar │                         │
│                       │ + Chapter    │                         │
│                       │   Highlight  │                         │
│                       └──────────────┘                         │
└─────────────────────────────────────────────────────────────────┘
```

---

## Content File Structure

```
content/
└── chapters/
    ├── chapter-1.mdx    # Foundations of AI-Native Development
    ├── chapter-2.mdx    # Designing for AI Collaboration
    ├── chapter-3.mdx    # Specification-Driven Development
    ├── chapter-4.mdx    # Quality and Testing in AI-Native Projects
    └── chapter-5.mdx    # Scaling AI-Native Practices
```

**MDX File Template**:
```mdx
---
id: 1
title: "Foundations of AI-Native Development"
summary: "Understand the core principles and paradigm shift"
order: 1
---

# Foundations of AI-Native Development

Introduction paragraph...

## Understanding AI-Native Principles

Topic 1.1 content (300-500 words)...

## The Shift from Traditional to AI-Native Workflows

Topic 1.2 content (300-500 words)...
```

---

## State Relationships

```
┌────────────────────────────────────────────────────────────────┐
│                     STATIC (Immutable)                          │
│  ┌─────────┐  1:N  ┌────────┐                                  │
│  │ Chapter │───────│ Topic  │                                  │
│  └─────────┘       └────────┘                                  │
│       │                │                                        │
│       └────────────────┘                                        │
│              │                                                  │
│              ▼                                                  │
│       ┌─────────────────┐                                      │
│       │ TableOfContents │                                      │
│       └─────────────────┘                                      │
└────────────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────────────┐
│                     CLIENT (Mutable)                            │
│  ┌─────────────────┐     ┌─────────────────┐                   │
│  │ ThemePreference │     │ WaitlistEntry[] │                   │
│  │  (localStorage) │     │  (localStorage) │                   │
│  └─────────────────┘     └─────────────────┘                   │
│                                                                 │
│  ┌─────────────────────────────────────────┐                   │
│  │ ReadingProgress (in-memory, not stored) │                   │
│  └─────────────────────────────────────────┘                   │
└────────────────────────────────────────────────────────────────┘
```

---

## Invariants

1. **Chapter Count**: Always exactly 5 chapters
2. **Topic Count**: Each chapter has exactly 2 topics (10 total)
3. **Chapter Order**: Chapters are ordered 1-5, topics within each are ordered .1, .2
4. **Content Immutability**: MDX content is static; changes require rebuild
5. **Email Uniqueness**: No duplicate emails in waitlist
6. **Theme Values**: Only 'light', 'dark', or 'system' allowed
