"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Copy, Check, Github, Linkedin, Twitter, MapPin } from "lucide-react";
import { SITE_CONFIG, NAV_ITEMS } from "@/config";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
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
        setIstTime("IST (UTC+5:30)");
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
      aria-label="Developer Dossier"
      className="hidden lg:flex lg:w-[310px] xl:w-[340px] shrink-0 lg:sticky lg:top-10 lg:self-start flex-col gap-6 rounded-2xl border border-border bg-card p-6 shadow-xs"
    >
      {/* Identity Header + Theme Switcher */}
      <div className="flex items-start justify-between gap-3">
        <Link href="#main" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-xl bg-primary text-primary-foreground font-mono font-bold text-sm flex items-center justify-center shrink-0">
            SS
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-foreground text-base tracking-tight group-hover:text-brand transition-colors">
              {SITE_CONFIG.name}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {SITE_CONFIG.handle}
            </span>
          </div>
        </Link>
        <ThemeToggle compact />
      </div>

      {/* Role & Live Availability (single status dot) */}
      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-foreground leading-snug">
          {SITE_CONFIG.role} at{" "}
          <span className="text-brand font-semibold">{SITE_CONFIG.company}</span>
        </p>

        <div className="flex items-center justify-between gap-2 text-xs font-mono text-muted-foreground">
          <span className="inline-flex items-center gap-2 text-foreground">
            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>{SITE_CONFIG.availability}</span>
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground pt-0.5">
          <MapPin size={12} aria-hidden="true" className="shrink-0" />
          <span>{SITE_CONFIG.location}</span>
          {istTime && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{istTime}</span>
            </>
          )}
        </div>
      </div>

      {/* Primary Actions */}
      <div className="flex flex-col gap-2.5">
        <Button asChild className="w-full h-10 justify-between px-4 text-xs">
          <a
            href={SITE_CONFIG.resumePdf}
            download={SITE_CONFIG.resumeDownloadName}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Download Resume (PDF)</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={copyEmail}
          className="w-full h-10 justify-between px-4 font-mono text-xs"
        >
          <span className="truncate">{copied ? "Email copied to clipboard" : SITE_CONFIG.email}</span>
          {copied ? (
            <Check size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          ) : (
            <Copy size={14} className="text-muted-foreground shrink-0" aria-hidden="true" />
          )}
        </Button>
      </div>

      <Separator />

      {/* Numbered Section Index */}
      <nav aria-label="Section Index" className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const id = item.href.replace("#", "");
          const isActive = activeSection === id;
          return (
            <Link
              key={item.name}
              href={item.href}
              aria-current={isActive ? "location" : undefined}
              className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                isActive
                  ? "bg-muted text-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              }`}
            >
              <span className="flex items-center gap-3">
                <span className={`font-mono text-[11px] tabular-nums ${isActive ? "text-brand" : "text-muted-foreground"}`}>
                  {item.index}
                </span>
                <span>{item.editorialLabel}</span>
              </span>
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-brand" aria-hidden="true" />
              )}
            </Link>
          );
        })}
      </nav>

      <Separator />

      {/* Social Links Row */}
      <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
        <span>Profiles</span>
        <div className="flex items-center gap-1">
          <a
            href={SITE_CONFIG.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg hover:bg-muted hover:text-foreground transition-colors"
          >
            <Github size={16} aria-hidden="true" />
          </a>
          <a
            href={SITE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg hover:bg-muted hover:text-foreground transition-colors"
          >
            <Linkedin size={16} aria-hidden="true" />
          </a>
          <a
            href={SITE_CONFIG.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter (X)"
            className="min-w-9 min-h-9 inline-flex items-center justify-center rounded-lg hover:bg-muted hover:text-foreground transition-colors"
          >
            <Twitter size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}
