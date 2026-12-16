import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <Section
      id="skills"
      ariaLabelledBy="skills-heading"
      spacing="md"
      bordered
      className="scroll-mt-header"
    >
      <SectionHeading
        id="skills-heading"
        eyebrow="Capabilities"
        title="Technical Skills"
        description="Core technologies across mobile, backend, database, web, and real-time communication."
      />

      <div className="mt-10 divide-y divide-border rounded-xl border border-border bg-surface shadow-xs">
        {skillCategories.map((category) => (
          <div
            key={category.id}
            className="grid gap-4 p-6 transition-colors duration-base ease-standard hover:bg-canvas/50 md:grid-cols-12 md:items-center md:gap-8"
          >
            <div className="md:col-span-5">
              <h3 className="text-base font-semibold text-fg sm:text-lg">
                {category.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-fg-secondary">
                {category.description}
              </p>
            </div>

            <ul
              aria-label={`${category.title} skills`}
              className="flex flex-wrap gap-2 md:col-span-7 md:justify-end"
            >
              {category.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-border bg-canvas px-3.5 py-1.5 text-sm font-medium text-fg shadow-xs"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
