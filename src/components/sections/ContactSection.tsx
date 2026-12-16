import { Section } from "@/components/layout/Section";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { contactContent } from "@/data/portfolio";

export function ContactSection() {
  return (
    <Section
      id="contact"
      ariaLabelledBy="contact-heading"
      spacing="lg"
      bordered
      className="scroll-mt-header"
    >
      <div className="rounded-xl border border-border bg-surface p-8 shadow-sm sm:p-10 md:p-12">
        <div className="max-w-content">
          <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">
            {contactContent.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
          >
            {contactContent.title}
          </h2>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-fg-secondary sm:text-lg">
            {contactContent.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={contactContent.primaryAction.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground shadow-xs transition-colors duration-base ease-standard hover:bg-accent-hover"
            >
              <span>{contactContent.primaryAction.label}</span>
              <ArrowUpRightIcon />
            </a>

            <a
              href={contactContent.secondaryAction.href}
              className="inline-flex items-center rounded-md border border-border bg-canvas px-5 py-2.5 text-sm font-medium text-fg shadow-xs transition-colors duration-base ease-standard hover:border-border-strong hover:bg-subtle"
            >
              {contactContent.secondaryAction.label}
            </a>
          </div>

          <p className="mt-6 text-xs text-fg-muted">{contactContent.note}</p>
        </div>
      </div>
    </Section>
  );
}
