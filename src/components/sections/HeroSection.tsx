import { Section } from "@/components/layout/Section";
import { ArrowDownIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import { heroContent } from "@/data/portfolio";

export function HeroSection() {
  return (
    <Section id="overview" ariaLabelledBy="hero-heading" spacing="lg">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-fg-secondary shadow-xs">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-status-ready" />
            <span>{heroContent.eyebrow}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-6 text-display font-semibold tracking-tight text-fg"
          >
            {heroContent.heading}
          </h1>

          <p className="mt-5 max-w-prose text-lg leading-relaxed text-fg-secondary">
            {heroContent.introduction}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={heroContent.primaryCta.href}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground shadow-xs transition-colors duration-base ease-standard hover:bg-accent-hover"
            >
              <span>{heroContent.primaryCta.label}</span>
              <ArrowDownIcon />
            </a>

            <a
              href={heroContent.secondaryCta.href}
              className="inline-flex items-center rounded-md border border-border bg-surface px-5 py-2.5 text-sm font-medium text-fg shadow-xs transition-colors duration-base ease-standard hover:border-border-strong hover:bg-subtle"
            >
              {heroContent.secondaryCta.label}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6 text-sm">
            <a
              href={heroContent.githubLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
            >
              <span>{heroContent.githubLink.label}</span>
              <ArrowUpRightIcon />
            </a>

            <a
              href={heroContent.pubDevLink.href}
              className="inline-flex items-center gap-1.5 font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
            >
              <span>{heroContent.pubDevLink.label}</span>
            </a>
          </div>
        </div>

        <aside
          aria-label="Profile overview"
          className="rounded-lg border border-border bg-surface p-6 shadow-xs lg:col-span-4"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">
            Overview
          </p>
          <dl className="mt-4 divide-y divide-border text-sm">
            <div className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
              <dt className="text-fg-muted">Experience</dt>
              <dd className="text-right font-medium text-fg">{heroContent.experience}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="text-fg-muted">Focus</dt>
              <dd className="text-right font-medium text-fg">Flutter &amp; Full-Stack</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="text-fg-muted">Open Source</dt>
              <dd className="text-right font-medium text-fg">4 pub.dev packages</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3 last:pb-0">
              <dt className="text-fg-muted">Location</dt>
              <dd className="text-right font-medium text-fg">{heroContent.location}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </Section>
  );
}
