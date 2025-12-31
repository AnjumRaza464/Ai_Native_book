import Link from 'next/link';
import { BookOpen, Github, Twitter } from 'lucide-react';

const footerLinks = {
  book: [
    { href: '/book#chapter-1', label: 'Chapter 1: Foundations' },
    { href: '/book#chapter-2', label: 'Chapter 2: AI Collaboration' },
    { href: '/book#chapter-3', label: 'Chapter 3: Specifications' },
    { href: '/book#chapter-4', label: 'Chapter 4: Quality' },
    { href: '/book#chapter-5', label: 'Chapter 5: Scaling' },
  ],
  site: [
    { href: '/', label: 'Home' },
    { href: '/book', label: 'Read the Book' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-primary" />
              <span className="font-semibold text-foreground">AI-Native Dev</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              The complete guide to building software with AI collaboration.
            </p>
            {/* Social links */}
            <div className="mt-4 flex gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Book Links */}
          <div>
            <h3 className="font-medium text-foreground">Chapters</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.book.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Site Links */}
          <div>
            <h3 className="font-medium text-foreground">Navigation</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.site.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter teaser */}
          <div>
            <h3 className="font-medium text-foreground">Stay Updated</h3>
            <p className="mt-4 text-sm text-muted-foreground">
              Join the waitlist for new chapters and exclusive content.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-block text-sm text-primary hover:underline"
            >
              Join the waitlist
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} AI-Native Driven Development. Free to read, free to share.
          </p>
        </div>
      </div>
    </footer>
  );
}
