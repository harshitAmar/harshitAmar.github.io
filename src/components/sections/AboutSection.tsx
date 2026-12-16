import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/portfolio";

export function AboutSection() {
  return (
    <Section
      id="about"
      ariaLabelledBy="about-heading"
      spacing="md"
      bordered
      className="scroll-mt-header"
    >
      <SectionHeading
        id="about-heading"
        eyebrow={aboutContent.eyebrow}
        title={aboutContent.title}
        description={aboutContent.description}
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
        <div className="space-y-5 lg:col-span-7">
          {aboutContent.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="max-w-prose text-base leading-relaxed text-fg-secondary sm:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <aside
          aria-label="Engineering focus areas"
          className="rounded-xl border border-border bg-surface p-6 shadow-xs lg:col-span-5"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">
            Core Focus
          </p>
          <dl className="mt-4 divide-y divide-border">
            {aboutContent.pillars.map((pillar) => (
              <div key={pillar.label} className="py-4 first:pt-0 last:pb-0">
                <dt className="text-sm font-semibold text-fg">{pillar.label}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-fg-secondary">
                  {pillar.detail}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Section>
  );
}
