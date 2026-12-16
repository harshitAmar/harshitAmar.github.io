"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  getProjectsByCategory,
  projectCategories,
  type ProjectCategory,
} from "@/data/projects";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>(
    "Mobile and Enterprise Applications",
  );
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visibleProjects = getProjectsByCategory(activeCategory);
  const activeCategoryMeta = projectCategories.find(
    (category) => category.title === activeCategory,
  );

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const count = projectCategories.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    const targetCategory = projectCategories[nextIndex];
    if (targetCategory) {
      setActiveCategory(targetCategory.title);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <Section
      id="projects"
      ariaLabelledBy="projects-heading"
      spacing="md"
      bordered
      className="scroll-mt-header"
    >
      <SectionHeading
        id="projects-heading"
        eyebrow="Selected Work"
        title="Projects & Case Studies"
        description="Explore applications, real-time infrastructure, and open-source Flutter packages."
      />

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap gap-2"
        >
          {projectCategories.map((category, index) => {
            const isSelected = category.title === activeCategory;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`tab-${category.id}`}
                type="button"
                role="tab"
                tabIndex={isSelected ? 0 : -1}
                aria-selected={isSelected}
                aria-controls={`panel-${category.id}`}
                onClick={() => setActiveCategory(category.title)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={[
                  "rounded-md border px-3.5 py-2 text-sm font-medium transition-colors duration-base ease-standard",
                  isSelected
                    ? "border-accent bg-accent-subtle text-accent"
                    : "border-border bg-surface text-fg-secondary hover:border-border-strong hover:text-fg",
                ].join(" ")}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        <Link
          href="/projects"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-fg transition-colors duration-base ease-standard hover:text-accent"
        >
          <span>View all projects</span>
          <ArrowRightIcon />
        </Link>
      </div>

      {activeCategoryMeta ? (
        <div
          id={`panel-${activeCategoryMeta.id}`}
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={`tab-${activeCategoryMeta.id}`}
          className="mt-8 rounded-lg outline-none"
        >
          <p className="max-w-prose text-sm text-fg-muted">
            {activeCategoryMeta.description}
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      ) : null}
    </Section>
  );
}
