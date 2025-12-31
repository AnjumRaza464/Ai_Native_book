'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { ChapterWithTopics } from '@/lib/types';
import { ChevronRight } from 'lucide-react';

interface ChapterCardProps {
  chapter: ChapterWithTopics;
}

export function ChapterCard({ chapter }: ChapterCardProps) {
  return (
    <Card className="group relative overflow-hidden transition-all hover:shadow-lg hover:border-primary/50">
      <Link href={`/book#chapter-${chapter.id}`} className="absolute inset-0 z-10">
        <span className="sr-only">Read Chapter {chapter.id}</span>
      </Link>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <span className="text-sm font-medium text-primary">
            Chapter {chapter.id}
          </span>
          <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
        </div>
        <CardTitle className="text-xl leading-tight group-hover:text-primary transition-colors">
          {chapter.title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-muted-foreground mb-4">
          {chapter.summary}
        </p>

        {chapter.topics.length > 0 && (
          <div className="space-y-1">
            {chapter.topics.map((topic) => (
              <div
                key={topic.id}
                className="flex items-center text-xs text-muted-foreground"
              >
                <span className="mr-2 text-primary/70">{topic.id}</span>
                <span className="truncate">{topic.title}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
