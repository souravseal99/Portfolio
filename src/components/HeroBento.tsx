"use client";

import { useState } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { SITE_CONFIG } from "@/config";
import { Button } from "@/components/ui/button";

export default function HeroBento() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-2.5 font-mono text-xs text-muted-foreground uppercase tracking-wider">
          <span className="text-brand font-semibold">01 / Overview</span>
          <span aria-hidden="true">·</span>
          <span>{SITE_CONFIG.location}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl xl:text-[3.4rem] font-bold tracking-tight text-foreground leading-[1.08] text-balance">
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

      {/* Restrained Swiss Hairline Spec Strip (Zero boxes, zero repeated paragraphs) */}
      <dl className="border-y border-border grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border">
        <div className="py-4 sm:pr-6 flex flex-col gap-1">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Engineering Practice
          </dt>
          <dd className="text-sm font-semibold text-foreground">
            Type safety from DB to UI
          </dd>
          <dd className="text-xs text-muted-foreground">
            Optimistic mutations &amp; ACID ledgers
          </dd>
        </div>

        <div className="py-4 sm:px-6 flex flex-col gap-1">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Enterprise Tenure
          </dt>
          <dd className="text-sm font-semibold text-foreground tabular-nums">
            {SITE_CONFIG.yearsExperience} @ {SITE_CONFIG.company}
          </dd>
          <dd className="text-xs text-muted-foreground">
            Fintech microservices &amp; React apps
          </dd>
        </div>

        <div className="py-4 sm:pl-6 flex flex-col gap-1">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            System Environment
          </dt>
          <dd className="text-sm font-semibold text-foreground font-mono">
            Debian GNU/Linux
          </dd>
          <dd className="text-xs text-muted-foreground">
            Docker, CI/CD &amp; open-source tooling
          </dd>
        </div>
      </dl>
    </div>
  );
}
