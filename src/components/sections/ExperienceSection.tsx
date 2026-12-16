import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experienceEntries } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <Section
      id="experience"
      ariaLabelledBy="experience-heading"
      spacing="md"
      bordered
      className="scroll-mt-header"
    >
      <SectionHeading
        id="experience-heading"
        eyebrow="Experience"
        title="Professional Experience"
        description="4+ years across product engineering teams and independent application delivery."
      />

      <ol
        aria-label="Professional experience timeline"
        className="relative mt-10 space-y-6 border-l border-border pl-6 sm:pl-8"
      >
        {experienceEntries.map((entry) => (
          <li key={entry.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-7 h-2.5 w-2.5 rounded-full border-2 border-accent bg-canvas sm:-left-[37px]"
            />

            <article className="rounded-lg border border-border bg-surface p-6 shadow-xs transition-colors duration-base ease-standard hover:border-border-strong">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-fg-muted">{entry.step}</span>
                    <span className="text-fg-muted" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono text-xs uppercase tracking-wider text-fg-secondary">
                      {entry.kind}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-fg">
                    {entry.organization}
                  </h3>
                  {entry.role ? (
                    <p className="mt-1 text-sm font-medium text-accent">{entry.role}</p>
                  ) : null}
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                {entry.summary}
              </p>

              <ul
                aria-label={`${entry.organization} verified focus areas`}
                className="mt-4 flex flex-wrap gap-1.5"
              >
                {entry.deliverables.map((item) => (
                  <li
                    key={item}
                    className="rounded-sm border border-border bg-canvas px-2.5 py-1 font-mono text-xs text-fg-secondary"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
