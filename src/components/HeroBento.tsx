"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Check, Terminal as TerminalIcon, Layers, GitCommitHorizontal } from "lucide-react";
import { SITE_CONFIG, FEATURED_PROJECT, EXPERIENCE_DATA, LEADERSHIP_DATA } from "@/config";
import { Button } from "@/components/ui/button";

export default function HeroBento() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const primaryExp = EXPERIENCE_DATA[0];
  const primaryLead = LEADERSHIP_DATA[0];

  return (
    <div className="flex flex-col gap-10">
      {/* Editorial Statement */}
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground uppercase tracking-wider">
          <span className="text-brand font-semibold">{SITE_CONFIG.yearsExperience} Enterprise</span>
          <span aria-hidden="true">/</span>
          <span>{SITE_CONFIG.location}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-tight text-foreground leading-[1.08] text-balance">
          Building resilient{" "}
          <span className="font-serif italic font-normal text-brand">
            web systems
          </span>
          , scalable APIs &amp; reactive interfaces.
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-prose">
          {SITE_CONFIG.hero.elevatorPitch}
        </p>

        {/* Mobile / Tablet Primary Actions (hidden on lg+ where DossierRail pins them) */}
        <div className="flex lg:hidden flex-wrap items-center gap-3 pt-1">
          <Button asChild size="lg" className="h-11 px-5 text-xs">
            <a
              href={SITE_CONFIG.resumePdf}
              download={SITE_CONFIG.resumeDownloadName}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Download Resume (PDF)</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={copyEmail}
            className="h-11 px-4 font-mono text-xs"
          >
            {copied ? (
              <Check size={14} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            ) : (
              <Copy size={14} className="text-brand" aria-hidden="true" />
            )}
            <span>{copied ? "Copied" : SITE_CONFIG.email}</span>
          </Button>
        </div>
      </div>

      {/* Asymmetric Tactile Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        {/* Bento Cell 1: Enterprise Engineering */}
        <div className="md:col-span-4 rounded-2xl border border-border bg-card p-6 flex flex-col justify-between gap-4 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
              Current Role
            </span>
            <span className="font-mono text-xs text-brand font-medium tabular-nums">
              {primaryExp.duration}
            </span>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-lg font-bold text-foreground">
              {primaryExp.company} — {primaryExp.role}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {primaryExp.domain}. Shipping client microservices, PostgreSQL performance tuning, and JWT auth workflows.
            </p>
          </div>

          <a
            href="#experience"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-foreground hover:text-brand transition-colors w-fit"
          >
            <span>Read career ledger</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>

        {/* Bento Cell 2: Open Source Mentorship */}
        <div className="md:col-span-2 rounded-2xl border border-border bg-card p-6 flex flex-col justify-between gap-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
              Leadership
            </span>
            <GitCommitHorizontal size={16} className="text-warm" aria-hidden="true" />
          </div>

          <div className="space-y-1">
            <h2 className="text-base font-bold text-foreground">
              {primaryLead.organization}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {primaryLead.title} ({primaryLead.years})
            </p>
          </div>

          <span className="font-mono text-xs text-muted-foreground">
            12+ contributors mentored
          </span>
        </div>

        {/* Bento Cell 3: Flagship Case Study Preview */}
        <div className="md:col-span-3 rounded-2xl border border-border bg-muted/60 p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-foreground font-medium">
              <Layers size={14} className="text-brand" aria-hidden="true" />
              <span>Flagship Build</span>
            </span>
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {FEATURED_PROJECT.stats}
            </span>
          </div>

          <div className="space-y-1">
            <h2 className="text-base font-bold text-foreground">
              RoomMate Platform
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Shared living platform with TanStack Query optimistic ledger settlements and atomic Prisma transactions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-brand hover:underline"
            >
              <span>Inspect 3-layer architecture</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            {FEATURED_PROJECT.links.live && (
              <a
                href={FEATURED_PROJECT.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground"
              >
                <span>Live Beta</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Bento Cell 4: Engineering Ethos & System Spec */}
        <div className="md:col-span-3 rounded-2xl border border-border bg-card p-6 flex flex-col justify-between gap-4 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground uppercase tracking-wider">
              <TerminalIcon size={14} className="text-brand" aria-hidden="true" />
              <span>Engineering Ethos</span>
            </span>
            <span className="font-mono text-xs text-muted-foreground">Debian · TS</span>
          </div>

          <ul className="space-y-2 text-sm text-foreground">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0" aria-hidden="true" />
              <span>End-to-end strict TypeScript safety</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-warm shrink-0" aria-hidden="true" />
              <span>Zero-latency optimistic mutations</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground/60 shrink-0" aria-hidden="true" />
              <span>Atomic PostgreSQL transaction integrity</span>
            </li>
          </ul>

          <a
            href="#arsenal"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors w-fit"
          >
            <span>Explore full stack</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
