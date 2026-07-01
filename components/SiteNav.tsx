"use client";

import Link from "next/link";
import { useState } from "react";
import { ShieldCheck, ChevronDown, Menu, X } from "lucide-react";
import { NAV } from "@/lib/site-content";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Magnetic } from "@/components/Magnetic";

export function SiteNav() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-line bg-paper/95 backdrop-blur sticky top-0 z-40">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-on-dark">
            <ShieldCheck className="h-4 w-4" strokeWidth={2} />
          </span>
          <span className="font-display text-lg tracking-tight text-ink">BIMS</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft hover:text-ink transition-colors"
                  aria-expanded={openMenu === item.label}
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
                {openMenu === item.label && (
                  <div className="absolute left-0 top-full pt-2 w-72">
                    <ul className="rounded-2xl border border-line bg-paper-dim p-2 shadow-lg shadow-black/10">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            className="block rounded-xl px-3 py-2.5 hover:bg-paper transition-colors"
                          >
                            <span className="block text-sm font-medium text-ink">{child.label}</span>
                            {child.blurb && (
                              <span className="block text-xs text-ink-soft mt-0.5">{child.blurb}</span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-soft hover:text-ink transition-colors"
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Magnetic className="hidden sm:inline-block">
            <Link
              href="/login"
              className="btn-tactile inline-flex rounded-full bg-navy text-on-dark text-sm font-medium px-5 py-2.5 hover:bg-navy-soft"
            >
              Sign in
            </Link>
          </Magnetic>
          <button
            className="lg:hidden text-ink"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-line bg-paper-dim px-6 py-4 space-y-4 max-h-[70vh] overflow-y-auto">
          {NAV.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-semibold text-ink"
              >
                {item.label}
              </Link>
              {item.children && (
                <ul className="mt-2 ml-3 space-y-1.5 border-l border-line pl-3">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-sm text-ink-soft hover:text-ink transition-colors"
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
