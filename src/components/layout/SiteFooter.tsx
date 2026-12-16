import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import { Container } from "./Container";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <Container size="container">
        <div className="flex flex-col gap-3 py-8 text-sm text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {siteConfig.owner}
          </p>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
            <Link
              href="/projects"
              className="font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
            >
              Projects
            </Link>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
            >
              <span>GitHub</span>
              <ArrowUpRightIcon />
            </a>
            <a
              href="#top"
              className="w-fit font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
            >
              Back to top
            </a>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
