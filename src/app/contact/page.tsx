import { WaitlistForm } from '@/components/contact/waitlist-form';
import type { Metadata } from 'next';
import { Mail, Github, Twitter } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact | AI-Native Development',
  description: 'Get in touch and join the waitlist for updates on AI-Native Driven Development.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4">
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Get In Touch
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Join the community and stay updated on AI-native development
          </p>
        </header>

        {/* Waitlist Section */}
        <section className="mb-16 rounded-lg border border-border bg-card p-8 text-center">
          <div className="mb-2 text-sm font-medium text-primary">Stay Updated</div>
          <h2 className="text-2xl font-semibold text-foreground">
            Join the Waitlist
          </h2>
          <p className="mt-3 text-muted-foreground">
            Be the first to know about new chapters, updates, and exclusive content.
          </p>

          <div className="mt-6 flex justify-center">
            <WaitlistForm />
          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            No spam, ever. Unsubscribe at any time.
          </p>
        </section>

        {/* Contact Methods */}
        <section className="grid gap-6 sm:grid-cols-3">
          <div className="rounded-lg border border-border p-6 text-center">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-primary/10 p-3">
                <Mail className="h-6 w-6 text-primary" />
              </div>
            </div>
            <h3 className="font-medium text-foreground">Email</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              For inquiries and feedback
            </p>
            <a
              href="mailto:hello@ainative.dev"
              className="mt-3 inline-block text-sm text-primary hover:underline"
            >
              hello@ainative.dev
            </a>
          </div>

          <div className="rounded-lg border border-border p-6 text-center">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-primary/10 p-3">
                <Github className="h-6 w-6 text-primary" />
              </div>
            </div>
            <h3 className="font-medium text-foreground">GitHub</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Contribute and report issues
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-primary hover:underline"
            >
              View on GitHub
            </a>
          </div>

          <div className="rounded-lg border border-border p-6 text-center">
            <div className="mb-4 flex justify-center">
              <div className="rounded-full bg-primary/10 p-3">
                <Twitter className="h-6 w-6 text-primary" />
              </div>
            </div>
            <h3 className="font-medium text-foreground">Twitter</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Follow for quick updates
            </p>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-primary hover:underline"
            >
              @ainativedev
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
