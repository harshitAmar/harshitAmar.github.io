import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import type { ProjectCaseStudy } from "@/data/projects";

function getStatusBadgeClasses(status: string): string {
  if (status === "Published on pub.dev") {
    return "bg-accent-subtle text-accent";
  }
  if (status === "In development" || status === "In progress") {
    return "border border-border-strong bg-subtle text-fg";
  }
  return "bg-subtle text-fg-secondary";
}

export function ProjectCard({ project }: { project: ProjectCaseStudy }) {
  const detailLabel = project.depth === "detailed" ? "Read case study" : "View details";

  return (
    <article className="flex flex-col justify-between rounded-lg border border-border bg-surface p-6 shadow-xs transition-colors duration-base ease-standard hover:border-border-strong">
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-fg-muted">{project.index}</span>
          <span
            className={[
              "rounded-sm px-2.5 py-0.5 font-mono text-xs font-medium",
              getStatusBadgeClasses(project.status),
            ].join(" ")}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-5 text-lg font-semibold text-fg">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors duration-base ease-standard hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-1 font-mono text-xs text-fg-muted">{project.organization}</p>

        <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
          {project.summary}
        </p>

        <ul
          aria-label={`${project.title} technologies`}
          className="mt-5 flex flex-wrap gap-1.5"
        >
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-sm border border-border bg-canvas px-2.5 py-0.5 font-mono text-xs text-fg-secondary"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 font-medium text-fg transition-colors duration-base ease-standard hover:text-accent"
        >
          <span>{detailLabel}</span>
          <ArrowRightIcon />
        </Link>

        {project.links?.[0] ? (
          <a
            href={project.links[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
          >
            <span>{project.links[0].label === "View on pub.dev" ? "pub.dev" : project.links[0].label}</span>
            <ArrowUpRightIcon />
          </a>
        ) : null}
      </div>
    </article>
  );
}
