"use client";

import React, { useState, useId, useRef } from "react";
import { ArrowUpRight, Globe, Copy, Check, Clock, KeyRound } from "lucide-react";
import { FEATURED_PROJECT, SECONDARY_PROJECTS } from "@/config";
import SectionHeader from "@/components/shared/SectionHeader";
import ProjectCard from "@/components/shared/ProjectCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export default function Projects() {
  const [activeTab, setActiveTab] = useState<"architecture" | "deployments">("architecture");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const baseId = useId();
  const archTabId = `${baseId}-tab-arch`;
  const envTabId = `${baseId}-tab-envs`;
  const archPanelId = `${baseId}-panel-arch`;
  const envPanelId = `${baseId}-panel-envs`;

  const archTabRef = useRef<HTMLButtonElement>(null);
  const envTabRef = useRef<HTMLButtonElement>(null);

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const hasEnvs = Boolean(FEATURED_PROJECT.deployments?.length);
    if (!hasEnvs) return;

    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const nextTab = activeTab === "architecture" ? "deployments" : "architecture";
      setActiveTab(nextTab);
      (nextTab === "architecture" ? archTabRef : envTabRef).current?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveTab("architecture");
      archTabRef.current?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveTab("deployments");
      envTabRef.current?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="Selected Work"
        subtitle="Case Studies"
        badge="Open Source & Systems"
      />

      {/* Flagship Case Study: RoomMate */}
      <Card className="rounded-xl border-border bg-card overflow-hidden gap-0 py-0 shadow-xs">
        <CardHeader className="px-6 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 space-y-0">
          <div className="flex items-center gap-2.5 flex-wrap font-mono text-xs">
            <span className="font-semibold text-brand whitespace-nowrap">Flagship</span>
            <span className="text-muted-foreground" aria-hidden="true">/</span>
            <span className="text-foreground font-medium whitespace-nowrap">
              {FEATURED_PROJECT.category}
            </span>
            {FEATURED_PROJECT.stats && (
              <>
                <span className="text-muted-foreground hidden sm:inline" aria-hidden="true">·</span>
                <span className="text-muted-foreground tabular-nums hidden sm:inline whitespace-nowrap">
                  {FEATURED_PROJECT.stats}
                </span>
              </>
            )}
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-muted/70 border border-border self-start sm:self-auto shrink-0"
            role="tablist"
            aria-label="RoomMate inspection tabs"
          >
            <button
              ref={archTabRef}
              id={archTabId}
              type="button"
              role="tab"
              tabIndex={activeTab === "architecture" ? 0 : -1}
              aria-selected={activeTab === "architecture"}
              aria-controls={archPanelId}
              onClick={() => setActiveTab("architecture")}
              onKeyDown={handleTabKeyDown}
              className={`min-h-8 px-3 py-1 rounded-md font-mono text-xs whitespace-nowrap cursor-pointer transition-colors ${
                activeTab === "architecture"
                  ? "bg-card text-foreground font-semibold shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              3-Layer Flow
            </button>
            {FEATURED_PROJECT.deployments && FEATURED_PROJECT.deployments.length > 0 && (
              <button
                ref={envTabRef}
                id={envTabId}
                type="button"
                role="tab"
                tabIndex={activeTab === "deployments" ? 0 : -1}
                aria-selected={activeTab === "deployments"}
                aria-controls={envPanelId}
                onClick={() => setActiveTab("deployments")}
                onKeyDown={handleTabKeyDown}
                className={`min-h-8 px-3 py-1 rounded-md font-mono text-xs whitespace-nowrap cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                  activeTab === "deployments"
                    ? "bg-card text-foreground font-semibold shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Globe size={12} className="text-brand shrink-0" aria-hidden="true" />
                <span>Live Envs ({FEATURED_PROJECT.deployments.length})</span>
              </button>
            )}
          </div>
        </CardHeader>

        <CardContent className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight text-balance">
              {FEATURED_PROJECT.title}
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-prose text-pretty">
              {FEATURED_PROJECT.tagline}
            </p>
          </div>

          {activeTab === "architecture" ? (
            <div
              id={archPanelId}
              role="tabpanel"
              aria-labelledby={archTabId}
              className="flex flex-col gap-3"
            >
              {FEATURED_PROJECT.systemSnapshot && (
                <>
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                      {FEATURED_PROJECT.systemSnapshot.title}
                    </span>
                    <span className="text-xs sm:text-sm text-muted-foreground text-pretty">
                      {FEATURED_PROJECT.systemSnapshot.summary}
                    </span>
                  </div>

                  {/* Uniform 3-Column Spec Grid */}
                  <div className="rounded-xl border border-border overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border bg-muted/20">
                    {FEATURED_PROJECT.systemSnapshot.layers.map((layer) => (
                      <div key={layer.tier} className="p-5 flex flex-col gap-3 min-w-0">
                        <div className="flex flex-col gap-1">
                          <span className="font-mono text-[11px] uppercase tracking-wider text-brand font-semibold whitespace-nowrap">
                            {layer.tier}
                          </span>
                          <h4 className="font-bold text-sm text-foreground">
                            {layer.title}
                          </h4>
                        </div>

                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-1 text-pretty">
                          {layer.flow}
                        </p>

                        <div className="pt-3 border-t border-border/70 font-mono text-[11px] text-foreground/80">
                          {layer.tech}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : (
            <div
              id={envPanelId}
              role="tabpanel"
              aria-labelledby={envTabId}
              className="flex flex-col gap-5"
            >
              {/* PaaS Free-Tier Cold Start Notice */}
              {FEATURED_PROJECT.demoCredentials && (
                <div className="rounded-xl border border-warm/30 bg-warm/5 px-4 py-3 flex items-start gap-3 text-xs text-foreground">
                  <Clock size={15} className="text-warm shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed text-pretty">
                    <strong className="font-semibold">Cold-Start Note: </strong>
                    <span className="text-muted-foreground">
                      {FEATURED_PROJECT.demoCredentials.paasNotice}
                    </span>
                  </p>
                </div>
              )}

              {/* 3 Hosted Environments */}
              <div className="rounded-xl border border-border overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border bg-muted/20">
                {FEATURED_PROJECT.deployments?.map((dep) => (
                  <a
                    key={dep.name}
                    href={dep.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-5 hover:bg-muted/50 transition-colors flex flex-col gap-3 min-w-0 group"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-[11px] text-brand uppercase tracking-wider font-semibold whitespace-nowrap">
                        {dep.environment}
                      </span>
                      <span className="font-bold text-sm text-foreground group-hover:text-brand transition-colors">
                        {dep.name}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-1 text-pretty">
                      {dep.description}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/70 font-mono text-[11px] text-muted-foreground group-hover:text-foreground transition-colors min-w-0">
                      <span className="wrap-anywhere min-w-0">
                        {dep.url.replace("https://", "")}
                      </span>
                      <ArrowUpRight size={13} className="shrink-0" aria-hidden="true" />
                    </div>
                  </a>
                ))}
              </div>

              {/* Seeded Demo Accounts & Invite Codes */}
              {FEATURED_PROJECT.demoCredentials && (
                <div className="rounded-xl border border-border bg-card overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-border bg-muted/30 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-foreground font-semibold uppercase tracking-wider">
                      <KeyRound size={12} className="text-brand" aria-hidden="true" />
                      <span>Demo Seed Accounts</span>
                    </span>

                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">
                        Password:{" "}
                        <code className="text-foreground font-semibold">
                          {FEATURED_PROJECT.demoCredentials.defaultPassword}
                        </code>
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            "demo-pass",
                            FEATURED_PROJECT.demoCredentials!.defaultPassword
                          )
                        }
                        aria-label="Copy demo account password"
                        className="min-h-7 px-2 py-0.5 rounded-md border border-border bg-background hover:bg-muted text-foreground inline-flex items-center gap-1 cursor-pointer transition-colors"
                      >
                        {copiedKey === "demo-pass" ? (
                          <>
                            <Check size={11} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={11} aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="divide-y divide-border">
                    {FEATURED_PROJECT.demoCredentials.accounts.map((acc) => (
                      <div
                        key={acc.email}
                        className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono"
                      >
                        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                          <span
                            className={`text-[11px] font-semibold ${
                              acc.role === "ADMIN" ? "text-brand" : "text-muted-foreground"
                            }`}
                          >
                            {acc.role}
                          </span>
                          <span className="text-foreground font-medium">{acc.email}</span>
                          <span className="text-muted-foreground hidden sm:inline">
                            · {acc.household} ({acc.inviteCode})
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(acc.email, acc.email)}
                          aria-label={`Copy email ${acc.email}`}
                          className="min-h-7 px-2.5 py-0.5 rounded-md border border-border bg-muted/40 hover:bg-muted text-foreground inline-flex items-center gap-1.5 text-[11px] cursor-pointer transition-colors"
                        >
                          {copiedKey === acc.email ? (
                            <>
                              <Check size={11} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy size={11} aria-hidden="true" />
                              <span>Copy Email</span>
                            </>
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>

        <CardFooter className="px-6 sm:px-8 py-4 border-t border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="font-mono text-xs text-muted-foreground">
            <span className="text-foreground font-medium">Stack: </span>
            <span>{FEATURED_PROJECT.stack.join(" · ")}</span>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {FEATURED_PROJECT.links.github && (
              <Button asChild size="default" className="h-9 px-4 text-xs">
                <a
                  href={FEATURED_PROJECT.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Source Code</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </Button>
            )}
            {FEATURED_PROJECT.links.live && FEATURED_PROJECT.links.live !== FEATURED_PROJECT.links.github && (
              <Button asChild variant="outline" size="default" className="h-9 px-4 text-xs">
                <a
                  href={FEATURED_PROJECT.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Live Beta</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>

      {/* Secondary Works Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SECONDARY_PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
