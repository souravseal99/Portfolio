"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Copy, Check, Github, Linkedin, Twitter } from "lucide-react";
import { SITE_CONFIG, NAV_ITEMS } from "@/config";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/ThemeToggle";

export default function DossierRail() {
  const [activeSection, setActiveSection] = useState("main");
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);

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
      { root: null, rootMargin: "-18% 0px -65% 0px", threshold: 0 }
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
      clearInterval(interval);
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside
      aria-label="Developer Index"
      className="hidden lg:flex lg:w-[260px] xl:w-[280px] shrink-0 lg:sticky lg:top-12 lg:self-start flex-col gap-7 lg:border-r lg:border-border lg:pr-8"
    >
      {/* Pure Typographic Identity + Labeled Theme Toggle */}
      <div className="flex items-start justify-between gap-3">
        <Link href="#main" className="group flex flex-col gap-0.5">
          <span className="font-bold text-foreground text-lg tracking-tight group-hover:text-brand transition-colors">
            {SITE_CONFIG.name}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {SITE_CONFIG.handle}
          </span>
        </Link>
        <ThemeToggle />
      </div>

      {/* Concise Status & Local Time */}
      <div className="flex flex-col gap-2 text-xs">
        <p className="text-sm text-muted-foreground leading-snug">
          {SITE_CONFIG.role}
          <span className="block text-foreground font-medium">
            {SITE_CONFIG.company} · {SITE_CONFIG.yearsExperience}
          </span>
        </p>

        <div className="flex items-center gap-2 font-mono text-foreground pt-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
          <span>{SITE_CONFIG.availability}</span>
        </div>

        <p className="font-mono text-[11px] text-muted-foreground tabular-nums">
          {SITE_CONFIG.location}
          {istTime ? ` · ${istTime}` : ""}
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2">
        <Button asChild size="default" className="w-full h-9 justify-between px-3.5 text-xs">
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

        <Button
          type="button"
          variant="outline"
          size="default"
          onClick={copyEmail}
          className="w-full h-9 justify-between px-3.5 font-mono text-[11px]"
        >
          <span className="truncate">{copied ? "Copied email" : "Copy email"}</span>
          {copied ? (
            <Check size={13} className="text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          ) : (
            <Copy size={13} className="text-muted-foreground shrink-0" aria-hidden="true" />
          )}
        </Button>
      </div>

      {/* Minimal Vertical Index */}
      <nav aria-label="Section Index" className="flex flex-col gap-1 border-t border-border pt-5">
        {NAV_ITEMS.map((item) => {
          const id = item.href.replace("#", "");
          const isActive = activeSection === id;
          return (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={`py-1.5 pl-3 border-l-2 text-xs transition-colors ${
                isActive
                  ? "border-brand text-foreground font-semibold"
                  : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
              }`}
            >
              {item.editorialLabel}
            </Link>
          );
        })}
      </nav>

      {/* Quiet Social Row */}
      <div className="flex items-center gap-1 border-t border-border pt-4">
        <a
          href={SITE_CONFIG.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Github size={15} aria-hidden="true" />
        </a>
        <a
          href={SITE_CONFIG.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Linkedin size={15} aria-hidden="true" />
        </a>
        <a
          href={SITE_CONFIG.socials.twitter}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Twitter (X)"
          className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <Twitter size={15} aria-hidden="true" />
        </a>
        <a
          href={SITE_CONFIG.socials.discord}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Discord"
          className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
          </svg>
        </a>
      </div>
    </aside>
  );
}
