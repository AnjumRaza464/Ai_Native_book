'use client';

import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { TableOfContents } from '@/lib/types';

interface ChapterNavProps {
  toc: TableOfContents;
  activeChapter: number;
  activeTopic: string | null;
  onChapterClick: (chapterId: number) => void;
  onTopicClick: (topicId: string) => void;
  className?: string;
}

export function ChapterNav({
  toc,
  activeChapter,
  activeTopic,
  onChapterClick,
  onTopicClick,
  className,
}: ChapterNavProps) {
  return (
    <nav
      className={cn('w-64 border-r border-border bg-background', className)}
      aria-label="Table of contents"
    >
      <ScrollArea className="h-[calc(100vh-4rem)]">
        <div className="p-4">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Contents
          </h2>
          <ul className="space-y-2">
            {toc.chapters.map((chapter) => (
              <li key={chapter.id}>
                <button
                  onClick={() => onChapterClick(chapter.id)}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors',
                    activeChapter === chapter.id
                      ? 'bg-accent text-accent-foreground'
                      : 'text-foreground hover:bg-accent/50'
                  )}
                  aria-current={activeChapter === chapter.id ? 'true' : undefined}
                >
                  <span className="text-muted-foreground mr-2">
                    {chapter.id}.
                  </span>
                  {chapter.title}
                </button>
                {chapter.topics.length > 0 && (
                  <ul className="ml-4 mt-1 space-y-1 border-l border-border pl-3">
                    {chapter.topics.map((topic) => (
                      <li key={topic.id}>
                        <button
                          onClick={() => onTopicClick(topic.id)}
                          className={cn(
                            'w-full text-left px-2 py-1 rounded text-xs transition-colors',
                            activeTopic === topic.id
                              ? 'text-primary font-medium'
                              : 'text-muted-foreground hover:text-foreground'
                          )}
                          aria-current={activeTopic === topic.id ? 'true' : undefined}
                        >
                          <span className="mr-1">{topic.id}</span>
                          {topic.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </ScrollArea>
    </nav>
  );
}
