import { type ChapterWithTopics, type TableOfContents, type TocChapter, generateSlug } from './types';

/**
 * Static chapter metadata
 * This data is used for navigation and previews
 */
export const chapters: ChapterWithTopics[] = [
  {
    id: 1,
    title: 'Foundations of AI-Native Development',
    summary: 'Understand the core principles and paradigm shift to AI-native workflows',
    order: 1,
    topics: [
      { id: '1.1', title: 'Understanding AI-Native Principles', chapterId: 1, slug: 'understanding-ai-native-principles' },
      { id: '1.2', title: 'The Shift from Traditional to AI-Native Workflows', chapterId: 1, slug: 'the-shift-from-traditional-to-ai-native-workflows' },
    ],
  },
  {
    id: 2,
    title: 'Designing for AI Collaboration',
    summary: 'Learn how to structure projects and partnerships for effective AI assistance',
    order: 2,
    topics: [
      { id: '2.1', title: 'Human-AI Partnership Models', chapterId: 2, slug: 'human-ai-partnership-models' },
      { id: '2.2', title: 'Structuring Projects for AI Assistance', chapterId: 2, slug: 'structuring-projects-for-ai-assistance' },
    ],
  },
  {
    id: 3,
    title: 'Specification-Driven Development',
    summary: 'Master the art of writing effective prompts and specifications for AI',
    order: 3,
    topics: [
      { id: '3.1', title: 'Writing Effective AI Prompts and Specifications', chapterId: 3, slug: 'writing-effective-ai-prompts-and-specifications' },
      { id: '3.2', title: 'Iterative Refinement with AI Feedback', chapterId: 3, slug: 'iterative-refinement-with-ai-feedback' },
    ],
  },
  {
    id: 4,
    title: 'Quality and Testing in AI-Native Projects',
    summary: 'Ensure quality through verification strategies and continuous integration',
    order: 4,
    topics: [
      { id: '4.1', title: 'Verification Strategies for AI-Generated Code', chapterId: 4, slug: 'verification-strategies-for-ai-generated-code' },
      { id: '4.2', title: 'Continuous Integration with AI Tools', chapterId: 4, slug: 'continuous-integration-with-ai-tools' },
    ],
  },
  {
    id: 5,
    title: 'Scaling AI-Native Practices',
    summary: 'Scale AI-native development across teams and into the future',
    order: 5,
    topics: [
      { id: '5.1', title: 'Team Adoption and Best Practices', chapterId: 5, slug: 'team-adoption-and-best-practices' },
      { id: '5.2', title: 'Future of AI-Native Development', chapterId: 5, slug: 'future-of-ai-native-development' },
    ],
  },
];

/**
 * Get all chapters
 */
export function getAllChapters(): ChapterWithTopics[] {
  return chapters;
}

/**
 * Get a specific chapter by ID
 */
export function getChapterById(id: number): ChapterWithTopics | undefined {
  return chapters.find((chapter) => chapter.id === id);
}

/**
 * Generate table of contents from chapters
 */
export function getTableOfContents(): TableOfContents {
  const tocChapters: TocChapter[] = chapters.map((chapter) => ({
    id: chapter.id,
    title: chapter.title,
    slug: generateSlug(chapter.title),
    topics: chapter.topics.map((topic) => ({
      id: topic.id,
      title: topic.title,
      slug: topic.slug,
    })),
  }));

  return { chapters: tocChapters };
}

/**
 * Get chapter slug for navigation
 */
export function getChapterSlug(chapterId: number): string {
  const chapter = getChapterById(chapterId);
  return chapter ? generateSlug(chapter.title) : '';
}

/**
 * Get total topic count
 */
export function getTotalTopics(): number {
  return chapters.reduce((acc, chapter) => acc + chapter.topics.length, 0);
}
