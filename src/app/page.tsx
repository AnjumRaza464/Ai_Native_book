import { HeroSection } from '@/components/home/hero-section';
import { ChapterCard } from '@/components/home/chapter-card';
import { getAllChapters } from '@/lib/chapters';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI-Native Driven Development | The Complete Guide',
  description: 'Master the art of AI-native development. Learn to work effectively with AI tools to build better software faster.',
};

export default function Home() {
  const chapters = getAllChapters();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        title="AI-Native Driven Development"
        tagline="The complete guide to building software with AI collaboration. Learn the principles, practices, and patterns that make AI an effective partner in your development workflow."
        ctaText="Start Reading"
        ctaHref="/book"
      />

      {/* Chapters Preview */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              What You'll Learn
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Five comprehensive chapters covering everything from foundations to scaling
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {chapters.map((chapter) => (
              <ChapterCard key={chapter.id} chapter={chapter} />
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="border-t border-border bg-muted/30 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Why AI-Native Development?
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            <div>
              <div className="mb-3 text-4xl">10x</div>
              <div className="text-sm text-muted-foreground">
                Faster development with AI-assisted coding
              </div>
            </div>
            <div>
              <div className="mb-3 text-4xl">5</div>
              <div className="text-sm text-muted-foreground">
                Core principles to transform your workflow
              </div>
            </div>
            <div>
              <div className="mb-3 text-4xl">100%</div>
              <div className="text-sm text-muted-foreground">
                Free access, no registration required
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
