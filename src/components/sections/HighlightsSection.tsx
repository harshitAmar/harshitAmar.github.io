import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { professionalHighlights } from "@/data/portfolio";

export function HighlightsSection() {
  const lastIndex = professionalHighlights.length - 1;

  return (
    <Section
      id="highlights"
      ariaLabelledBy="highlights-heading"
      spacing="md"
      bordered
      className="scroll-mt-header"
    >
      <SectionHeading
        id="highlights-heading"
        eyebrow="Highlights"
        title="Domains & Application Experience"
        description="Real-world product domains built across mobile, real-time media, business software, and enterprise workflows."
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {professionalHighlights.map((item, idx) => {
          const isLast = idx === lastIndex;
          return (
            <article
              key={item.id}
              className={[
                "rounded-lg border border-border bg-surface p-6 shadow-xs transition-colors duration-base ease-standard hover:border-border-strong",
                isLast ? "sm:col-span-2 lg:col-span-1" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-fg-muted">{item.index}</span>
                <span className="rounded-sm bg-subtle px-2.5 py-0.5 font-mono text-xs text-fg-secondary">
                  {item.category}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-fg">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
