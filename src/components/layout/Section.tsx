import type { ReactNode } from "react";
import type { ContainerWidth, SectionSpacing } from "@/design-system/tokens";
import { Container } from "./Container";

export interface SectionProps {
  id?: string;
  ariaLabelledBy?: string;
  spacing?: SectionSpacing;
  width?: ContainerWidth;
  bordered?: boolean;
  className?: string;
  children: ReactNode;
}

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  sm: "py-section-sm",
  md: "py-section-md",
  lg: "py-section-lg",
};

export function Section({
  id,
  ariaLabelledBy,
  spacing = "md",
  width = "container",
  bordered = false,
  className = "",
  children,
}: SectionProps) {
  const sectionClasses = [
    SPACING_CLASSES[spacing],
    bordered ? "border-t border-border" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section id={id} aria-labelledby={ariaLabelledBy} className={sectionClasses}>
      <Container size={width}>{children}</Container>
    </section>
  );
}
