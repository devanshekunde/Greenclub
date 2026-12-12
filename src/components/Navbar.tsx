"use client";

import React, { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Initiatives", href: "#initiatives" },
  { label: "Events", href: "#events" },
  { label: "Impact", href: "#impact" },
  { label: "Projects", href: "#projects" },
  { label: "Join Us", href: "#join" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-forest text-[var(--color-on-dark)] border-b border-white/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Brand Emblem + Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-3 group rounded-md py-1 pr-2"
            aria-label="TCET Green Club Home"
          >
            <div className="w-10 h-10 rounded-full bg-white p-0.5 overflow-hidden shrink-0 ring-1 ring-white/25">
              <img
                src="/Greenclub/images/tcet-green-club-logo.png"
                alt="TCET Green Club emblem"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <span className="font-serif font-semibold text-base sm:text-lg tracking-tight block text-white">
                TCET Green Club
              </span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--color-on-dark-muted)] block">
                Grow · Protect · Sustain
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-[var(--color-on-dark)]/90 hover:text-white hover:bg-white/10 rounded-md transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Theme toggle + Join CTA + Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "light"
                  ? "Switch to forest night mode"
                  : "Switch to natural paper light mode"
              }
              title={
                theme === "light" ? "Forest Night Mode" : "Natural Paper Mode"
              }
              className="p-2 rounded-md text-[var(--color-on-dark-muted)] hover:text-white hover:bg-white/10 transition-colors"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            <a
              href="#join"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-md bg-leaf hover:bg-leaf-hover text-white text-sm font-semibold transition-colors shadow-sm"
            >
              Join the Movement
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden p-2 rounded-md text-white hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="lg:hidden bg-forest-dark border-t border-white/10 px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-medium text-[var(--color-on-dark)] hover:bg-white/10"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-white/10">
            <a
              href="#join"
              onClick={() => setMobileOpen(false)}
              className="block w-full text-center px-4 py-2.5 rounded-md bg-leaf hover:bg-leaf-hover text-white font-semibold"
            >
              Join the Movement
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
