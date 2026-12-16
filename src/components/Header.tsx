"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, NAV_ITEMS } from "@/config";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [activeSection, setActiveSection] = useState("main");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => item.href.replace("#", ""));

    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px",
      threshold: 0,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      const intersecting = entries.filter((e) => e.isIntersecting);
      if (intersecting.length === 0) return;

      const topEntry = intersecting.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      setActiveSection(topEntry.target.id);
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScroll = () => {
      if (window.scrollY < 80) {
        setActiveSection("main");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand & Single Live Availability Status */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="#main"
            className="font-bold text-white tracking-tight text-sm hover:text-cyan-400 transition-colors flex items-center gap-1.5 rounded-md py-1"
          >
            <span>{SITE_CONFIG.name}</span>
            <span className="text-slate-400 font-mono font-normal text-xs">({SITE_CONFIG.handle})</span>
          </Link>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-slate-300 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>{SITE_CONFIG.availability}</span>
          </span>
        </div>

        {/* Center: Desktop Monospace Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1 font-mono text-xs">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace("#", "");
            const isActive = activeSection === id;
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`px-3 py-2 rounded-lg transition-colors whitespace-nowrap hover:text-cyan-400 ${
                  isActive ? "text-cyan-400 font-medium bg-cyan-500/10" : "text-slate-300"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Right: Primary Resume CTA (Shadcn Button, 8px radius) */}
        <div className="flex items-center gap-3 shrink-0">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-cyan-500/35 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-200 hover:border-cyan-400/60 text-xs font-medium"
          >
            <a
              href={SITE_CONFIG.resumePdf}
              download={SITE_CONFIG.resumeDownloadName}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Resume (PDF)</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (5 items <= limit) */}
      <nav
        aria-label="Mobile Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-t border-white/[0.08] pb-[env(safe-area-inset-bottom)]"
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
                  isActive ? "text-cyan-400" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon size={18} aria-hidden="true" className={isActive ? "opacity-100" : "opacity-75"} />
                <span className="text-[11px] font-mono tracking-wide">{item.mobileLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
