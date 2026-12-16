import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/Icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProjectsByCategory } from "@/data/projects";

export function OpenSourceSection() {
  const openSourceItems = getProjectsByCategory("Open Source");
  const lastIndex = openSourceItems.length - 1;

  return (
    <Section
      id="open-source"
      ariaLabelledBy="open-source-heading"
      spacing="md"
      bordered
      className="scroll-mt-header"
    >
      <SectionHeading
        id="open-source-heading"
        eyebrow="Open Source"
        title="Published Flutter Packages & Tooling"
        description="Published pub.dev packages with public source repositories, plus upcoming CLI tooling in development."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {openSourceItems.map((pkg, idx) => {
          const isInDev = pkg.status === "In development";
          const isLastOdd = idx === lastIndex && openSourceItems.length % 2 === 1;
          const pubDevLink = pkg.links?.find((link) => link.label.includes("pub.dev"));
          const repoLink = pkg.links?.find((link) => link.label.includes("GitHub"));

          return (
            <article
              key={pkg.slug}
              className={[
                "flex flex-col justify-between rounded-lg border border-border bg-surface p-6 shadow-xs transition-colors duration-base ease-standard hover:border-border-strong",
                isLastOdd ? "md:col-span-2" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-mono text-base font-semibold text-fg">
                    <Link
                      href={`/projects/${pkg.slug}`}
                      className="transition-colors duration-base ease-standard hover:text-accent"
                    >
                      {pkg.title}
                    </Link>
                  </h3>
                  <span
                    className={[
                      "rounded-sm px-2.5 py-0.5 font-mono text-xs font-medium",
                      isInDev
                        ? "border border-border-strong bg-subtle text-fg"
                        : "bg-accent-subtle text-accent",
                    ].join(" ")}
                  >
                    {isInDev ? "In development" : "pub.dev"}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                  {pkg.summary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 text-sm">
                <Link
                  href={`/projects/${pkg.slug}`}
                  className="inline-flex items-center gap-1.5 font-medium text-fg transition-colors duration-base ease-standard hover:text-accent"
                >
                  <span>Case study</span>
                  <ArrowRightIcon />
                </Link>

                <div className="flex flex-wrap items-center gap-4">
                  {pubDevLink ? (
                    <a
                      href={pubDevLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
                    >
                      <span>View on pub.dev</span>
                      <ArrowUpRightIcon />
                    </a>
                  ) : null}

                  {repoLink ? (
                    <a
                      href={repoLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
                    >
                      <span>Source</span>
                      <ArrowUpRightIcon />
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
