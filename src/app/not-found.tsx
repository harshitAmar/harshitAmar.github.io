import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { ArrowLeftIcon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFoundPage() {
  return (
    <Section ariaLabelledBy="not-found-heading" spacing="lg">
      <div className="max-w-content">
        <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">404</p>
        <h1
          id="not-found-heading"
          className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
        >
          Page not found
        </h1>
        <p className="mt-4 max-w-prose text-base leading-relaxed text-fg-secondary">
          The requested page or project case study could not be found.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground shadow-xs transition-colors duration-base ease-standard hover:bg-accent-hover"
          >
            <ArrowLeftIcon />
            <span>Back to portfolio</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-fg shadow-xs transition-colors duration-base ease-standard hover:border-border-strong hover:bg-subtle"
          >
            Browse projects
          </Link>
        </div>
      </div>
    </Section>
  );
}
