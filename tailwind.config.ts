import type { Config } from "tailwindcss";
import { designTokens } from "./src/design-system/tokens";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: designTokens.colors.bg.canvas,
        surface: designTokens.colors.bg.surface,
        elevated: designTokens.colors.bg.elevated,
        subtle: designTokens.colors.bg.subtle,
        header: designTokens.colors.bg.header,
        fg: {
          DEFAULT: designTokens.colors.text.primary,
          secondary: designTokens.colors.text.secondary,
          muted: designTokens.colors.text.muted,
        },
        border: {
          DEFAULT: designTokens.colors.border.subtle,
          strong: designTokens.colors.border.strong,
        },
        accent: {
          DEFAULT: designTokens.colors.accent.DEFAULT,
          hover: designTokens.colors.accent.hover,
          subtle: designTokens.colors.accent.subtle,
          foreground: designTokens.colors.accent.foreground,
        },
        "focus-ring": designTokens.colors.focusRing,
        "status-ready": designTokens.colors.statusReady,
      },
      fontFamily: {
        sans: [designTokens.typography.fontFamily.sans],
        mono: [designTokens.typography.fontFamily.mono],
      },
      fontSize: {
        xs: [designTokens.fontSize.xs, { lineHeight: designTokens.typography.lineHeight.normal }],
        sm: [designTokens.fontSize.sm, { lineHeight: designTokens.typography.lineHeight.normal }],
        base: [
          designTokens.fontSize.base,
          { lineHeight: designTokens.typography.lineHeight.normal },
        ],
        lg: [designTokens.fontSize.lg, { lineHeight: designTokens.typography.lineHeight.normal }],
        xl: [designTokens.fontSize.xl, { lineHeight: designTokens.typography.lineHeight.snug }],
        "2xl": [
          designTokens.fontSize["2xl"],
          { lineHeight: designTokens.typography.lineHeight.snug },
        ],
        "3xl": [
          designTokens.fontSize["3xl"],
          {
            lineHeight: designTokens.typography.lineHeight.tight,
            letterSpacing: designTokens.typography.letterSpacing.tight,
          },
        ],
        "4xl": [
          designTokens.fontSize["4xl"],
          {
            lineHeight: designTokens.typography.lineHeight.tight,
            letterSpacing: designTokens.typography.letterSpacing.tight,
          },
        ],
        display: [
          designTokens.fontSize.display,
          {
            lineHeight: designTokens.typography.lineHeight.tight,
            letterSpacing: designTokens.typography.letterSpacing.tight,
          },
        ],
      },
      spacing: {
        gutter: designTokens.spacing.gutter,
        "section-sm": designTokens.spacing.sectionSm,
        "section-md": designTokens.spacing.sectionMd,
        "section-lg": designTokens.spacing.sectionLg,
        header: designTokens.layoutWidths.headerHeight,
      },
      maxWidth: {
        prose: designTokens.layoutWidths.prose,
        content: designTokens.layoutWidths.content,
        container: designTokens.layoutWidths.container,
        wide: designTokens.layoutWidths.wide,
      },
      borderRadius: {
        none: designTokens.borderRadius.none,
        sm: designTokens.borderRadius.sm,
        DEFAULT: designTokens.borderRadius.md,
        md: designTokens.borderRadius.md,
        lg: designTokens.borderRadius.lg,
        xl: designTokens.borderRadius.xl,
        full: designTokens.borderRadius.full,
      },
      boxShadow: {
        xs: designTokens.shadows.xs,
        sm: designTokens.shadows.sm,
        DEFAULT: designTokens.shadows.sm,
        md: designTokens.shadows.md,
        lg: designTokens.shadows.lg,
        focus: designTokens.shadows.focus,
      },
      transitionDuration: {
        fast: designTokens.transitions.duration.fast,
        base: designTokens.transitions.duration.base,
        slow: designTokens.transitions.duration.slow,
      },
      transitionTimingFunction: {
        standard: designTokens.transitions.easing.standard,
      },
    },
  },
  plugins: [],
};

export default config;
