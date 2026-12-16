/**
 * Typed design token definitions referencing the CSS custom properties in
 * `src/styles/tokens.css`. Components and Tailwind configuration consume
 * these tokens to avoid hardcoded styling values.
 */

export const designTokens = {
  colors: {
    bg: {
      canvas: "var(--color-bg-canvas)",
      surface: "var(--color-bg-surface)",
      elevated: "var(--color-bg-surface-elevated)",
      subtle: "var(--color-bg-subtle)",
      header: "var(--color-bg-header)",
    },
    text: {
      primary: "var(--color-text-primary)",
      secondary: "var(--color-text-secondary)",
      muted: "var(--color-text-muted)",
    },
    border: {
      subtle: "var(--color-border-subtle)",
      strong: "var(--color-border-strong)",
    },
    accent: {
      DEFAULT: "var(--color-accent)",
      hover: "var(--color-accent-hover)",
      subtle: "var(--color-accent-subtle)",
      foreground: "var(--color-accent-foreground)",
    },
    focusRing: "var(--color-focus-ring)",
    statusReady: "var(--color-status-ready)",
  },
  typography: {
    fontFamily: {
      sans: "var(--font-sans)",
      mono: "var(--font-mono)",
    },
    fontWeight: {
      regular: "var(--font-weight-regular)",
      medium: "var(--font-weight-medium)",
      semibold: "var(--font-weight-semibold)",
      bold: "var(--font-weight-bold)",
    },
    lineHeight: {
      tight: "var(--leading-tight)",
      snug: "var(--leading-snug)",
      normal: "var(--leading-normal)",
      relaxed: "var(--leading-relaxed)",
    },
    letterSpacing: {
      tight: "var(--tracking-tight)",
      normal: "var(--tracking-normal)",
      wide: "var(--tracking-wide)",
    },
  },
  fontSize: {
    xs: "var(--text-xs)",
    sm: "var(--text-sm)",
    base: "var(--text-base)",
    lg: "var(--text-lg)",
    xl: "var(--text-xl)",
    "2xl": "var(--text-2xl)",
    "3xl": "var(--text-3xl)",
    "4xl": "var(--text-4xl)",
    display: "var(--text-display)",
  },
  spacing: {
    1: "var(--space-1)",
    2: "var(--space-2)",
    3: "var(--space-3)",
    4: "var(--space-4)",
    5: "var(--space-5)",
    6: "var(--space-6)",
    8: "var(--space-8)",
    10: "var(--space-10)",
    12: "var(--space-12)",
    16: "var(--space-16)",
    20: "var(--space-20)",
    24: "var(--space-24)",
    gutter: "var(--space-gutter)",
    sectionSm: "var(--space-section-sm)",
    sectionMd: "var(--space-section-md)",
    sectionLg: "var(--space-section-lg)",
  },
  borderRadius: {
    none: "var(--radius-none)",
    sm: "var(--radius-sm)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
    xl: "var(--radius-xl)",
    full: "var(--radius-full)",
  },
  shadows: {
    xs: "var(--shadow-xs)",
    sm: "var(--shadow-sm)",
    md: "var(--shadow-md)",
    lg: "var(--shadow-lg)",
    focus: "var(--shadow-focus)",
  },
  layoutWidths: {
    prose: "var(--width-prose)",
    content: "var(--width-content)",
    container: "var(--width-container)",
    wide: "var(--width-wide)",
    headerHeight: "var(--height-header)",
  },
  transitions: {
    duration: {
      fast: "var(--duration-fast)",
      base: "var(--duration-base)",
      slow: "var(--duration-slow)",
    },
    easing: {
      standard: "var(--ease-standard)",
    },
  },
} as const;

export type DesignTokens = typeof designTokens;
export type ContainerWidth = "prose" | "content" | "container" | "wide";
export type SectionSpacing = "sm" | "md" | "lg";
