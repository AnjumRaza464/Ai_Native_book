'use client';

import { useState, useEffect, useCallback } from 'react';
import type { ReadingProgress } from '@/lib/types';

interface UseReadingProgressOptions {
  /** IDs of elements to observe (chapter/topic headings) */
  sectionIds: string[];
  /** Offset from top for intersection detection */
  rootMargin?: string;
}

interface UseReadingProgressReturn {
  /** Current reading progress */
  progress: ReadingProgress;
  /** Scroll to a specific section by ID */
  scrollToSection: (sectionId: string) => void;
}

export function useReadingProgress(
  options: UseReadingProgressOptions
): UseReadingProgressReturn {
  const { sectionIds, rootMargin = '-20% 0px -80% 0px' } = options;

  const [progress, setProgress] = useState<ReadingProgress>({
    currentChapter: 1,
    currentTopic: null,
    percentage: 0,
  });

  // Track scroll percentage
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percentage = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

      setProgress((prev) => ({
        ...prev,
        percentage: Math.round(percentage * 10) / 10,
      }));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial calculation

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track current section using Intersection Observer
  useEffect(() => {
    if (sectionIds.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;

            // Parse chapter and topic from ID
            // Expected format: "chapter-1" or "topic-1-1"
            if (id.startsWith('chapter-')) {
              const chapterId = parseInt(id.replace('chapter-', ''), 10);
              setProgress((prev) => ({
                ...prev,
                currentChapter: chapterId,
                currentTopic: null,
              }));
            } else if (id.startsWith('topic-')) {
              const parts = id.replace('topic-', '').split('-');
              const chapterId = parseInt(parts[0], 10);
              const topicId = `${parts[0]}.${parts[1]}`;
              setProgress((prev) => ({
                ...prev,
                currentChapter: chapterId,
                currentTopic: topicId,
              }));
            }
          }
        });
      },
      {
        rootMargin,
        threshold: 0,
      }
    );

    // Observe all sections
    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [sectionIds, rootMargin]);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return { progress, scrollToSection };
}
