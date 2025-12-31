/**
 * Client API Contracts: AI-Native Book Website
 *
 * These TypeScript interfaces define the contracts for all client-side
 * operations. No server API exists; all operations are client-side only.
 *
 * @module contracts/client-api
 */

// ============================================================================
// CONTENT TYPES (Static, derived from MDX at build time)
// ============================================================================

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
 * Full chapter data including topics and content
 */
export interface ChapterWithContent extends Chapter {
  /** Topics in this chapter */
  topics: Topic[];

  /** MDX content (compiled) */
  content: React.ReactNode;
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

// ============================================================================
// WAITLIST API (localStorage operations)
// ============================================================================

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
 * Waitlist service interface
 */
export interface WaitlistService {
  /**
   * Add email to waitlist
   * @param email - Email address to add
   * @returns Result indicating success or error
   */
  addEmail(email: string): WaitlistResult;

  /**
   * Check if email is already on waitlist
   * @param email - Email to check
   * @returns true if email exists
   */
  hasEmail(email: string): boolean;

  /**
   * Get all waitlist entries (for debugging/export)
   * @returns Array of all entries
   */
  getAll(): WaitlistEntry[];

  /**
   * Get count of waitlist entries
   * @returns Number of entries
   */
  getCount(): number;
}

// ============================================================================
// THEME API (next-themes integration)
// ============================================================================

/**
 * Theme preference values
 */
export type ThemePreference = 'light' | 'dark' | 'system';

/**
 * Resolved theme (what's actually applied)
 */
export type ResolvedTheme = 'light' | 'dark';

/**
 * Theme context value from next-themes
 */
export interface ThemeContextValue {
  /** Current theme preference */
  theme: ThemePreference | undefined;

  /** Resolved theme based on preference and system */
  resolvedTheme: ResolvedTheme | undefined;

  /** Set theme preference */
  setTheme: (theme: ThemePreference) => void;

  /** System theme preference */
  systemTheme: ResolvedTheme | undefined;
}

// ============================================================================
// READING PROGRESS API
// ============================================================================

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
 * Reading progress hook return value
 */
export interface UseReadingProgressReturn {
  /** Current reading progress */
  progress: ReadingProgress;

  /** Scroll to specific chapter */
  scrollToChapter: (chapterId: number) => void;

  /** Scroll to specific topic */
  scrollToTopic: (topicId: string) => void;
}

// ============================================================================
// COMPONENT PROPS CONTRACTS
// ============================================================================

/**
 * Props for Header component
 */
export interface HeaderProps {
  /** Currently active route */
  activeRoute: '/' | '/book' | '/about' | '/contact';
}

/**
 * Props for ChapterNav component
 */
export interface ChapterNavProps {
  /** Table of contents data */
  toc: TableOfContents;

  /** Currently active chapter */
  activeChapter: number;

  /** Currently active topic */
  activeTopic: string | null;

  /** Callback when chapter is clicked */
  onChapterClick: (chapterId: number) => void;

  /** Callback when topic is clicked */
  onTopicClick: (topicId: string) => void;
}

/**
 * Props for ProgressBar component
 */
export interface ProgressBarProps {
  /** Progress percentage (0-100) */
  percentage: number;

  /** Whether to show percentage label */
  showLabel?: boolean;
}

/**
 * Props for WaitlistForm component
 */
export interface WaitlistFormProps {
  /** Callback on successful submission */
  onSuccess?: (email: string) => void;

  /** Callback on submission error */
  onError?: (error: WaitlistError) => void;
}

/**
 * Props for ChapterCard component (home page preview)
 */
export interface ChapterCardProps {
  /** Chapter data */
  chapter: Chapter;

  /** Topics in this chapter */
  topics: Topic[];
}

/**
 * Props for HeroSection component
 */
export interface HeroSectionProps {
  /** Book title */
  title: string;

  /** Tagline/subtitle */
  tagline: string;

  /** CTA button text */
  ctaText: string;

  /** CTA button href */
  ctaHref: string;
}

// ============================================================================
// MDX COMPONENT CONTRACTS
// ============================================================================

/**
 * Custom MDX components available in chapter content
 */
export interface MDXComponents {
  /** Heading components */
  h1: React.ComponentType<React.HTMLAttributes<HTMLHeadingElement>>;
  h2: React.ComponentType<React.HTMLAttributes<HTMLHeadingElement>>;
  h3: React.ComponentType<React.HTMLAttributes<HTMLHeadingElement>>;

  /** Paragraph */
  p: React.ComponentType<React.HTMLAttributes<HTMLParagraphElement>>;

  /** Code blocks */
  pre: React.ComponentType<React.HTMLAttributes<HTMLPreElement>>;
  code: React.ComponentType<React.HTMLAttributes<HTMLElement>>;

  /** Lists */
  ul: React.ComponentType<React.HTMLAttributes<HTMLUListElement>>;
  ol: React.ComponentType<React.HTMLAttributes<HTMLOListElement>>;
  li: React.ComponentType<React.HTMLAttributes<HTMLLIElement>>;

  /** Inline elements */
  strong: React.ComponentType<React.HTMLAttributes<HTMLElement>>;
  em: React.ComponentType<React.HTMLAttributes<HTMLElement>>;
  a: React.ComponentType<React.AnchorHTMLAttributes<HTMLAnchorElement>>;

  /** Custom components */
  Callout: React.ComponentType<{ type?: 'info' | 'warning' | 'tip'; children: React.ReactNode }>;
  CodeBlock: React.ComponentType<{ language?: string; children: string }>;
}

// ============================================================================
// VALIDATION UTILITIES
// ============================================================================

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
