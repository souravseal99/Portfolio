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
      {/* Pure Typographic Identity + Theme Toggle */}
      <div className="flex items-start justify-between gap-3">
        <Link href="#main" className="group flex flex-col gap-0.5">
          <span className="font-bold text-foreground text-lg tracking-tight group-hover:text-brand transition-colors">
            {SITE_CONFIG.name}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {SITE_CONFIG.handle}
          </span>
        </Link>
        <ThemeToggle compact />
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
      <nav aria-label="Section Index" className="flex flex-col gap-0.5 border-t border-border pt-5">
        {NAV_ITEMS.map((item) => {
          const id = item.href.replace("#", "");
          const isActive = activeSection === id;
          return (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={`flex items-center gap-3 py-1.5 text-xs transition-colors ${
                isActive
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  isActive ? "text-brand" : "text-muted-foreground"
                }`}
              >
                {item.index}
              </span>
              <span>{item.editorialLabel}</span>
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
      </div>
    </aside>
  );
}
