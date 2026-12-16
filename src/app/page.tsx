import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HighlightsSection } from "@/components/sections/HighlightsSection";
import { OpenSourceSection } from "@/components/sections/OpenSourceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { getCanonicalUrl, siteConfig } from "@/config/site";

const canonical = getCanonicalUrl("/");

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  ...(canonical ? { alternates: { canonical } } : {}),
  openGraph: {
    type: "website",
    title: siteConfig.title,
    description: siteConfig.description,
    ...(canonical ? { url: canonical } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <HighlightsSection />
      <ProjectsSection />
      <OpenSourceSection />
      <ContactSection />
    </>
  );
}
