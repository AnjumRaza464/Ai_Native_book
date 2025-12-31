import { BookContent } from '@/components/book/book-content';
import { getAllChapters, getTableOfContents } from '@/lib/chapters';
import type { Metadata } from 'next';

// Import MDX chapters
import Chapter1 from '../../../content/chapters/chapter-1.mdx';
import Chapter2 from '../../../content/chapters/chapter-2.mdx';
import Chapter3 from '../../../content/chapters/chapter-3.mdx';
import Chapter4 from '../../../content/chapters/chapter-4.mdx';
import Chapter5 from '../../../content/chapters/chapter-5.mdx';

export const metadata: Metadata = {
  title: 'Read the Book | AI-Native Development',
  description: 'Read the complete guide to AI-Native Driven Development. Learn to work effectively with AI tools in your development workflow.',
};

const ChapterComponents = [Chapter1, Chapter2, Chapter3, Chapter4, Chapter5];

export default function BookPage() {
  const chapters = getAllChapters();
  const toc = getTableOfContents();

  return (
    <BookContent chapters={chapters} toc={toc}>
      {ChapterComponents.map((ChapterMDX, index) => (
        <div key={index + 1} id={`chapter-${index + 1}-content`}>
          <ChapterMDX />
        </div>
      ))}
    </BookContent>
  );
}
