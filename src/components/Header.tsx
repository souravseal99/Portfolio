"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, NAV_ITEMS } from "@/config";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  const [activeSection, setActiveSection] = useState("main");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => item.href.replace("#", ""));

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.filter((e) => e.isIntersecting);
        if (intersecting.length === 0) return;
        const topEntry = intersecting.sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
        )[0];
        setActiveSection(topEntry.target.id);
      },
      { root: null, rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      if (window.scrollY < 80) setActiveSection("main");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Mobile / Tablet Top Bar (hidden on lg+ where sticky DossierRail takes over) */}
      <header className="lg:hidden sticky top-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="#main"
            className="flex items-center gap-2.5 font-semibold text-foreground text-sm tracking-tight"
          >
            <span className="w-8 h-8 rounded-lg bg-primary text-primary-foreground font-mono text-xs font-bold inline-flex items-center justify-center">
              SS
            </span>
            <span className="flex flex-col leading-tight">
              <span>{SITE_CONFIG.name}</span>
              <span className="font-mono text-[11px] text-muted-foreground font-normal">
                {SITE_CONFIG.handle}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            <ThemeToggle compact />
            <Button asChild size="sm" className="h-9 px-3 text-xs">
              <a
                href={SITE_CONFIG.resumePdf}
                download={SITE_CONFIG.resumeDownloadName}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Resume</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Dock (5 items) */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-t border-border pb-[env(safe-area-inset-bottom)]"
      >
        <div className="flex items-center justify-around h-16 px-2">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`flex flex-col items-center justify-center min-w-11 min-h-11 w-full h-full gap-1 rounded-lg transition-colors ${
                  isActive
                    ? "text-brand font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon size={18} aria-hidden="true" />
                <span className="text-[11px] font-mono tracking-tight">
                  {item.mobileLabel}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
