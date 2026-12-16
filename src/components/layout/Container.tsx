import type { ReactNode } from "react";
import type { ContainerWidth } from "@/design-system/tokens";

type ContainerElement = "div" | "section" | "header" | "footer" | "main";

export interface ContainerProps {
  children: ReactNode;
  size?: ContainerWidth;
  as?: ContainerElement;
  className?: string;
}

const WIDTH_CLASSES: Record<ContainerWidth, string> = {
  prose: "max-w-prose",
  content: "max-w-content",
  container: "max-w-container",
  wide: "max-w-wide",
};

export function Container({
  children,
  size = "container",
  as: Component = "div",
  className = "",
}: ContainerProps) {
  const classes = ["mx-auto w-full px-gutter", WIDTH_CLASSES[size], className]
    .filter(Boolean)
    .join(" ");

  return <Component className={classes}>{children}</Component>;
}
