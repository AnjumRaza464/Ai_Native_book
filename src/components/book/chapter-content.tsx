'use client';

import { cn } from '@/lib/utils';
import type { ChapterWithTopics } from '@/lib/types';

interface ChapterContentProps {
  chapter: ChapterWithTopics;
  children: React.ReactNode;
  className?: string;
}

export function ChapterContent({
  chapter,
  children,
  className,
}: ChapterContentProps) {
  return (
    <article
      id={`chapter-${chapter.id}`}
      className={cn('scroll-mt-16', className)}
    >
      <header className="mb-8 border-b border-border pb-6">
        <span className="text-sm font-medium text-muted-foreground">
          Chapter {chapter.id}
        </span>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground">
          {chapter.title}
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">
          {chapter.summary}
        </p>
      </header>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        {children}
      </div>
    </article>
  );
}

interface TopicSectionProps {
  topicId: string;
  children: React.ReactNode;
  className?: string;
}

export function TopicSection({
  topicId,
  children,
  className,
}: TopicSectionProps) {
  // Convert topicId "1.1" to "topic-1-1" format for anchor
  const anchorId = `topic-${topicId.replace('.', '-')}`;

  return (
    <section
      id={anchorId}
      className={cn('scroll-mt-20', className)}
    >
      {children}
    </section>
  );
}
