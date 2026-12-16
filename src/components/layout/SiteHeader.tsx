"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Container } from "./Container";

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
      >
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        event.target instanceof Node &&
        !headerRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-border bg-header backdrop-blur-md"
    >
      <Container size="container">
        <div className="flex h-header items-center justify-between gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 rounded-md py-1 text-fg transition-colors duration-base ease-standard hover:text-accent"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border-strong bg-surface font-mono text-xs font-semibold tracking-tight text-fg shadow-xs transition-colors duration-base ease-standard group-hover:border-accent group-hover:text-accent"
            >
              {siteConfig.monogram}
            </span>
            <span className="text-sm font-semibold tracking-tight sm:text-base">
              {siteConfig.owner}
            </span>
          </Link>

          <div className="hidden items-center gap-4 lg:gap-6 md:flex">
            <nav aria-label="Primary navigation">
              <ul className="flex items-center gap-4 lg:gap-6">
                {siteConfig.navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="whitespace-nowrap rounded-sm py-1 text-sm font-medium text-fg-secondary transition-colors duration-base ease-standard hover:text-fg"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <span aria-hidden="true" className="h-4 w-px bg-border" />

            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-fg-secondary shadow-xs transition-colors duration-base ease-standard hover:border-border-strong hover:bg-subtle hover:text-fg"
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>
      </Container>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-surface md:hidden"
        >
          <Container size="container">
            <nav aria-label="Mobile navigation" className="py-4">
              <ul className="flex flex-col gap-1">
                {siteConfig.navigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-md px-3 py-2.5 text-sm font-medium text-fg-secondary transition-colors duration-base ease-standard hover:bg-subtle hover:text-fg"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
