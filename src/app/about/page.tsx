import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | AI-Native Development',
  description: 'Learn about the AI-Native Driven Development book and its mission to transform how developers work with AI.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            About This Book
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A guide born from real-world AI-native development experience
          </p>
        </header>

        {/* Content */}
        <article className="prose prose-neutral dark:prose-invert max-w-none">
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground">The Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              AI-Native Driven Development is a free, open resource dedicated to helping developers
              embrace AI as a genuine development partner. This isn't about replacing developers—it's
              about amplifying their capabilities and transforming how we build software.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground">Why This Book Exists</h2>
            <p className="text-muted-foreground leading-relaxed">
              The software industry is experiencing a fundamental shift. AI tools have evolved from
              simple autocomplete to sophisticated collaborators capable of understanding complex
              requirements and generating production-quality code. Yet most developers are only
              scratching the surface of what's possible.
            </p>
            <p className="text-muted-foreground leading-relaxed mt-4">
              This book bridges the gap between having AI tools and truly leveraging them. It teaches
              the principles, practices, and patterns that transform AI from a novelty into an
              indispensable part of your development workflow.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground">What You'll Learn</h2>
            <ul className="text-muted-foreground space-y-3 mt-4">
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>The core principles that make AI-native development effective</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>How to structure projects for optimal AI assistance</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>The art of specification-driven development with AI</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>Quality assurance strategies for AI-generated code</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary mr-2">•</span>
                <span>How to scale AI-native practices across teams</span>
              </li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground">The Approach</h2>
            <p className="text-muted-foreground leading-relaxed">
              Every concept in this book comes from real-world application. These aren't theoretical
              frameworks—they're battle-tested practices refined through actual development work.
              The examples are practical, the advice is actionable, and the principles are immediately
              applicable to your projects.
            </p>
          </section>

          <section className="border-t border-border pt-12">
            <h2 className="text-2xl font-semibold text-foreground">Open and Free</h2>
            <p className="text-muted-foreground leading-relaxed">
              This book is free to read because knowledge about effective AI collaboration should be
              accessible to everyone. The software industry is changing, and every developer deserves
              the opportunity to evolve with it.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
