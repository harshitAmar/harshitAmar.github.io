import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ArrowLeftIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getCanonicalUrl, siteConfig } from "@/config/site";
import { getProjectsByCategory, projectCategories } from "@/data/projects";

const projectsTitle = "Projects";
const projectsDescription =
  "Curated showcase of mobile, enterprise, real-time communication, and open-source Flutter and full-stack projects by Amarjeet Srivastava.";
const canonical = getCanonicalUrl("/projects/");

export const metadata: Metadata = {
  title: projectsTitle,
  description: projectsDescription,
  ...(canonical ? { alternates: { canonical } } : {}),
  openGraph: {
    type: "website",
    title: `${projectsTitle} | ${siteConfig.owner}`,
    description: projectsDescription,
    ...(canonical ? { url: canonical } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: `${projectsTitle} | ${siteConfig.owner}`,
    description: projectsDescription,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Section ariaLabelledBy="projects-archive-heading" spacing="md">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
        >
          <ArrowLeftIcon />
          <span>Back to portfolio</span>
        </Link>

        <div className="mt-6 max-w-content">
          <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">
            Project Showcase
          </p>
          <h1
            id="projects-archive-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
          >
            Projects &amp; Case Studies
          </h1>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-fg-secondary sm:text-lg">
            Engineering work organized across mobile and enterprise applications,
            real-time communication infrastructure, and open-source Flutter packages.
          </p>
        </div>

        <nav aria-label="Project categories" className="mt-8 flex flex-wrap gap-2">
          {projectCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="rounded-md border border-border bg-surface px-3.5 py-1.5 text-sm font-medium text-fg-secondary shadow-xs transition-colors duration-base ease-standard hover:border-border-strong hover:text-fg"
            >
              {category.title}
            </a>
          ))}
        </nav>
      </Section>

      {projectCategories.map((category) => {
        const items = getProjectsByCategory(category.title);
        return (
          <Section
            key={category.id}
            id={category.id}
            ariaLabelledBy={`${category.id}-heading`}
            spacing="md"
            bordered
            className="scroll-mt-header"
          >
            <SectionHeading
              id={`${category.id}-heading`}
              eyebrow={`${items.length} Projects`}
              title={category.title}
              description={category.description}
            />

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}
