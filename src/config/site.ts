export const THEME_STORAGE_KEY = "autoportfolio-theme";
export const DEFAULT_SITE_URL = "https://harshitAmar.github.io";

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export const siteConfig = {
  owner: "Amarjeet Srivastava",
  role: "Senior Flutter / Full-Stack Developer",
  experienceSummary: "4+ years",
  monogram: "AS",
  title: "Amarjeet Srivastava — Senior Flutter / Full-Stack Developer",
  description:
    "Developer portfolio of Amarjeet Srivastava, Senior Flutter / Full-Stack Developer with 4+ years of experience across Flutter, Dart, React, Next.js, Node.js, Firebase, MongoDB, and WebRTC.",
  githubUrl: "https://github.com/harshitAmar",
  navigation: [
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Experience", href: "/#experience" },
    { label: "Projects", href: "/#projects" },
    { label: "Open Source", href: "/#open-source" },
    { label: "Contact", href: "/#contact" },
  ] satisfies readonly NavItem[],
} as const;

/**
 * Returns the configured public site URL (`NEXT_PUBLIC_SITE_URL` if valid,
 * otherwise `DEFAULT_SITE_URL` for GitHub Pages deployment).
 */
export function getConfiguredSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      return new URL(raw);
    } catch {
      // Fall back to default site URL if env var is malformed.
    }
  }
  return new URL(DEFAULT_SITE_URL);
}

export function getCanonicalUrl(pathname: string): string {
  return new URL(pathname, getConfiguredSiteUrl()).toString();
}
