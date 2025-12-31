'use client';

import { useCallback, useMemo, useState, Children, isValidElement, cloneElement } from 'react';
import { ChapterNav } from './chapter-nav';
import { ProgressBar } from './progress-bar';
import { useReadingProgress } from '@/hooks/use-reading-progress';
import { cn } from '@/lib/utils';
import type { ChapterWithTopics, TableOfContents } from '@/lib/types';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BookContentProps {
  chapters: ChapterWithTopics[];
  toc: TableOfContents;
  children: React.ReactNode;
}

export function BookContent({
  chapters,
  toc,
  children,
}: BookContentProps) {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);

  // Generate section IDs for the reading progress hook
  const sectionIds = useMemo(() => {
    const ids: string[] = [];
    chapters.forEach((chapter) => {
      ids.push(`chapter-${chapter.id}`);
      chapter.topics.forEach((topic) => {
        ids.push(`topic-${topic.id.replace('.', '-')}`);
      });
    });
    return ids;
  }, [chapters]);

  const { progress, scrollToSection } = useReadingProgress({
    sectionIds,
  });

  const handleChapterClick = useCallback(
    (chapterId: number) => {
      scrollToSection(`chapter-${chapterId}`);
      setIsMobileNavOpen(false);
    },
    [scrollToSection]
  );

  const handleTopicClick = useCallback(
    (topicId: string) => {
      scrollToSection(`topic-${topicId.replace('.', '-')}`);
      setIsMobileNavOpen(false);
    },
    [scrollToSection]
  );

  // Convert children to array and pair with chapter data
  const childArray = Children.toArray(children);

  return (
    <div className="min-h-screen bg-background">
      {/* Progress bar at top */}
      <ProgressBar percentage={progress.percentage} />

      {/* Mobile menu button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed left-4 top-20 z-40 lg:hidden"
        onClick={() => setIsMobileNavOpen(!isMobileNavOpen)}
        aria-label={isMobileNavOpen ? 'Close menu' : 'Open menu'}
      >
        {isMobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      <div className="flex">
        {/* Sidebar navigation - hidden on mobile unless open */}
        <aside
          className={cn(
            'fixed inset-y-0 left-0 z-30 w-64 transform bg-background transition-transform duration-300 ease-in-out lg:static lg:translate-x-0',
            isMobileNavOpen ? 'translate-x-0' : '-translate-x-full'
          )}
        >
          <div className="pt-20 lg:pt-4">
            <ChapterNav
              toc={toc}
              activeChapter={progress.currentChapter}
              activeTopic={progress.currentTopic}
              onChapterClick={handleChapterClick}
              onTopicClick={handleTopicClick}
            />
          </div>
        </aside>

        {/* Mobile overlay */}
        {isMobileNavOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/50 lg:hidden"
            onClick={() => setIsMobileNavOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Main content area */}
        <main className="flex-1 px-4 py-8 lg:px-8 lg:py-12">
          <div className="mx-auto max-w-3xl">
            {chapters.map((chapter, index) => (
              <article
                key={chapter.id}
                id={`chapter-${chapter.id}`}
                className="mb-16 scroll-mt-20"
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
                  {childArray[index]}
                </div>
              </article>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
