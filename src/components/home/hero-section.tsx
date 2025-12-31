'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen } from 'lucide-react';

interface HeroSectionProps {
  title: string;
  tagline: string;
  ctaText: string;
  ctaHref: string;
}

export function HeroSection({
  title,
  tagline,
  ctaText,
  ctaHref,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-background to-background" />

      <div className="mx-auto max-w-4xl px-4 text-center">
        {/* Icon */}
        <div className="mb-8 flex justify-center">
          <div className="rounded-full bg-primary/10 p-4">
            <BookOpen className="h-12 w-12 text-primary" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          {title}
        </h1>

        {/* Tagline */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {tagline}
        </p>

        {/* CTA Button */}
        <div className="mt-10 flex justify-center gap-4">
          <Button asChild size="lg" className="group">
            <Link href={ctaHref}>
              {ctaText}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            5 Comprehensive Chapters
          </span>
          <span className="hidden sm:inline">•</span>
          <span>Free to Read</span>
          <span className="hidden sm:inline">•</span>
          <span>No Registration Required</span>
        </div>
      </div>
    </section>
  );
}
