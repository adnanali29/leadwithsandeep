"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export type PageId = "home" | "framework" | "reflection" | "about" | "contact";

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const NAV_ITEMS: { page: PageId; label: string }[] = [
  { page: "home", label: "Home" },
  { page: "framework", label: "The ACE approach" },
  { page: "about", label: "About Sandeep" },
  { page: "contact", label: "Let’s talk" },
  { page: "reflection", label: "Take the reflection" },
];

export default function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white">
      <div className="wrap flex items-center justify-between h-20">
        <button
          type="button"
          onClick={() => handleNav("home")}
          className="shrink-0"
        >
          <img
            src="/logo.png"
            width={960}
            height={161}
            alt="leadwithsandeep, leadership that builds trust"
            className="w-[218px] sm:w-[240px] xl:w-[290px] h-auto"
          />
        </button>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
          {NAV_ITEMS.map(({ page, label }) => (
            <button
              key={page}
              type="button"
              onClick={() => handleNav(page)}
              aria-current={activePage === page ? "page" : undefined}
              className={
                page === "reflection"
                  ? "ml-2 bg-brand-800 hover:bg-brand-900 text-white px-5 py-3 rounded-full text-base font-semibold whitespace-nowrap transition-colors"
                  : `px-3 py-3 rounded-full text-base whitespace-nowrap transition-colors ${
                      activePage === page
                        ? "nav-link nav-on text-ink-900 font-semibold"
                        : "nav-link text-ink-900 font-medium"
                    }`
              }
            >
              {label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2.5 rounded-lg text-ink-900 hover:bg-surface-subtle"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          className="lg:hidden bg-white px-4 pt-3 pb-6 space-y-2"
          aria-label="Main"
        >
          {NAV_ITEMS.map(({ page, label }) => (
            <button
              key={page}
              type="button"
              onClick={() => handleNav(page)}
              aria-current={activePage === page ? "page" : undefined}
              className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium ${
                page === "reflection"
                  ? "bg-brand-800 text-white hover:bg-brand-900"
                  : "text-ink-900 hover:bg-surface-subtle"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
