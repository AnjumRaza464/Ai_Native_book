/**
 * Type definitions for AI-Native Book Website
 * Based on contracts/client-api.ts
 */

/**
 * Chapter metadata from MDX frontmatter
 */
export interface Chapter {
  /** Unique identifier (1-5) */
  id: number;

  /** Chapter title for display */
  title: string;

  /** Short description for previews */
  summary: string;

  /** Display order (matches id) */
  order: number;
}

/**
 * Topic within a chapter
 */
export interface Topic {
  /** Topic identifier (e.g., "1.1", "1.2") */
  id: string;

  /** Topic title */
  title: string;

  /** Reference to parent chapter */
  chapterId: number;

  /** URL-safe slug for anchor links */
  slug: string;
}

/**
 * Full chapter data including topics
 */
export interface ChapterWithTopics extends Chapter {
  /** Topics in this chapter */
  topics: Topic[];
}

/**
 * Table of contents entry for navigation
 */
export interface TocChapter {
  id: number;
  title: string;
  slug: string;
  topics: TocTopic[];
}

export interface TocTopic {
  id: string;
  title: string;
  slug: string;
}

/**
 * Complete table of contents
 */
export interface TableOfContents {
  chapters: TocChapter[];
}

/**
 * Current reading position
 */
export interface ReadingProgress {
  /** Current chapter being read (1-5) */
  currentChapter: number;

  /** Current topic being read (e.g., "2.1"), null if between sections */
  currentTopic: string | null;

  /** Overall progress through book (0-100) */
  percentage: number;
}

/**
 * Waitlist entry stored in localStorage
 */
export interface WaitlistEntry {
  /** User's email address */
  email: string;

  /** Submission timestamp (ISO 8601) */
  timestamp: string;
}

/**
 * Result of waitlist submission
 */
export type WaitlistResult =
  | { success: true; message: string }
  | { success: false; error: WaitlistError };

/**
 * Possible waitlist errors
 */
export type WaitlistError =
  | 'INVALID_EMAIL'
  | 'DUPLICATE_EMAIL'
  | 'STORAGE_UNAVAILABLE'
  | 'STORAGE_FULL';

/**
 * Theme preference values
 */
export type ThemePreference = 'light' | 'dark' | 'system';

/**
 * Email validation regex (RFC 5322 simplified)
 */
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email);
}

/**
 * Generate slug from title
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
