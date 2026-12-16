import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Section } from "@/components/layout/Section";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
} from "@/components/ui/Icons";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { getProjectBySlug, projectCaseStudies } from "@/data/projects";

export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return projectCaseStudies.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    };
  }

  const description = `${project.title} (${project.category}) — ${project.summary}`;
  const canonical = getCanonicalUrl(`/projects/${project.slug}/`);

  return {
    title: project.title,
    description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "article",
      title: `${project.title} | ${siteConfig.owner}`,
      description,
      ...(canonical ? { url: canonical } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${siteConfig.owner}`,
      description,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projectCaseStudies.findIndex((item) => item.slug === project.slug);
  const previousProject =
    currentIdx > 0 ? projectCaseStudies[currentIdx - 1] : undefined;
  const nextProject =
    currentIdx >= 0 && currentIdx < projectCaseStudies.length - 1
      ? projectCaseStudies[currentIdx + 1]
      : undefined;

  return (
    <Section ariaLabelledBy="project-title" spacing="md">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm text-fg-muted"
      >
        <Link
          href="/"
          className="transition-colors duration-base ease-standard hover:text-fg"
        >
          Portfolio
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href="/projects"
          className="transition-colors duration-base ease-standard hover:text-fg"
        >
          Projects
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-fg-secondary">{project.title}</span>
      </nav>

      <article className="mt-8">
        <header className="border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-fg-muted">
              {project.category}
            </span>
            <span
              className={[
                "rounded-sm px-2.5 py-0.5 font-mono text-xs font-medium",
                project.status === "Published on pub.dev"
                  ? "bg-accent-subtle text-accent"
                  : project.status === "In development" || project.status === "In progress"
                    ? "border border-border-strong bg-subtle text-fg"
                    : "bg-subtle text-fg-secondary",
              ].join(" ")}
            >
              {project.status}
            </span>
          </div>

          <h1
            id="project-title"
            className="mt-4 text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
          >
            {project.title}
          </h1>

          <p className="mt-4 max-w-prose text-lg leading-relaxed text-fg-secondary">
            {project.summary}
          </p>

          <dl className="mt-8 grid gap-4 rounded-lg border border-border bg-surface p-5 shadow-xs sm:grid-cols-3">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-muted">
                Context
              </dt>
              <dd className="mt-1 text-sm font-medium text-fg">{project.organization}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-muted">
                Category
              </dt>
              <dd className="mt-1 text-sm font-medium text-fg">{project.category}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-fg-muted">
                Status
              </dt>
              <dd className="mt-1 text-sm font-medium text-fg">{project.status}</dd>
            </div>
          </dl>

          {project.links && project.links.length > 0 ? (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-fg shadow-xs transition-colors duration-base ease-standard hover:border-border-strong hover:bg-subtle"
                >
                  <span>{link.label}</span>
                  {link.external ? <ArrowUpRightIcon /> : null}
                </a>
              ))}
            </div>
          ) : null}
        </header>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section aria-labelledby="overview-heading">
              <h2
                id="overview-heading"
                className="text-xl font-semibold tracking-tight text-fg"
              >
                Project Overview
              </h2>
              <p className="mt-3 max-w-prose text-base leading-relaxed text-fg-secondary">
                {project.overview}
              </p>
            </section>

            {project.problemOrPurpose ? (
              <section aria-labelledby="purpose-heading">
                <h2
                  id="purpose-heading"
                  className="text-xl font-semibold tracking-tight text-fg"
                >
                  Problem &amp; Purpose
                </h2>
                <p className="mt-3 max-w-prose text-base leading-relaxed text-fg-secondary">
                  {project.problemOrPurpose}
                </p>
              </section>
            ) : null}

            {project.contribution ? (
              <section aria-labelledby="contribution-heading">
                <h2
                  id="contribution-heading"
                  className="text-xl font-semibold tracking-tight text-fg"
                >
                  My Contribution
                </h2>
                <p className="mt-3 max-w-prose text-base leading-relaxed text-fg-secondary">
                  {project.contribution}
                </p>
              </section>
            ) : null}

            {project.features && project.features.length > 0 ? (
              <section aria-labelledby="features-heading">
                <h2
                  id="features-heading"
                  className="text-xl font-semibold tracking-tight text-fg"
                >
                  Important Features
                </h2>
                <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-fg-secondary">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.architecture && project.architecture.length > 0 ? (
              <section aria-labelledby="architecture-heading">
                <h2
                  id="architecture-heading"
                  className="text-xl font-semibold tracking-tight text-fg"
                >
                  Architecture &amp; Technical Implementation
                </h2>
                <ul className="mt-3 space-y-2.5 text-base leading-relaxed text-fg-secondary">
                  {project.architecture.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {project.challengesAndSolutions &&
            project.challengesAndSolutions.length > 0 ? (
              <section aria-labelledby="challenges-heading">
                <h2
                  id="challenges-heading"
                  className="text-xl font-semibold tracking-tight text-fg"
                >
                  Engineering Challenges &amp; Solutions
                </h2>
                <div className="mt-4 space-y-4">
                  {project.challengesAndSolutions.map((item) => (
                    <div
                      key={item.challenge}
                      className="rounded-lg border border-border bg-surface p-5 shadow-xs"
                    >
                      <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">
                        Challenge
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-fg">
                        {item.challenge}
                      </p>
                      <p className="mt-4 font-mono text-xs uppercase tracking-wider text-fg-muted">
                        Solution
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
                        {item.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-lg border border-border bg-surface p-6 shadow-xs">
              <h2 className="font-mono text-xs uppercase tracking-wider text-fg-muted">
                Technical Stack
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-border bg-canvas px-3 py-1 font-mono text-xs font-medium text-fg"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {project.inProgressNote ? (
              <div className="rounded-lg border border-border-strong bg-subtle p-6">
                <h2 className="font-mono text-xs uppercase tracking-wider text-fg-muted">
                  Status Note
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary">
                  {project.inProgressNote}
                </p>
              </div>
            ) : null}
          </aside>
        </div>

        <nav
          aria-label="Case study navigation"
          className="mt-14 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-fg shadow-xs transition-colors duration-base ease-standard hover:border-border-strong hover:bg-subtle"
            >
              <ArrowLeftIcon />
              <span>All Projects</span>
            </Link>
            <Link
              href="/#projects"
              className="text-sm font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
            >
              Back to portfolio
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            {previousProject ? (
              <Link
                href={`/projects/${previousProject.slug}`}
                className="inline-flex items-center gap-1.5 font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
              >
                <ArrowLeftIcon />
                <span>{previousProject.title}</span>
              </Link>
            ) : null}
            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex items-center gap-1.5 font-medium text-fg transition-colors duration-base ease-standard hover:text-accent"
              >
                <span>{nextProject.title}</span>
                <ArrowRightIcon />
              </Link>
            ) : null}
          </div>
        </nav>
      </article>
    </Section>
  );
}
