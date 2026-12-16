"use client";

import React, { useState, useId } from "react";
import { ArrowUpRight, ArrowRight, Globe } from "lucide-react";
import { FEATURED_PROJECT, SECONDARY_PROJECTS } from "@/config";
import SectionHeader from "@/components/shared/SectionHeader";
import ProjectCard from "@/components/shared/ProjectCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

export default function Projects() {
  const [activeTab, setActiveTab] = useState<"architecture" | "deployments">("architecture");
  const baseId = useId();
  const archTabId = `${baseId}-tab-arch`;
  const envTabId = `${baseId}-tab-envs`;
  const archPanelId = `${baseId}-panel-arch`;
  const envPanelId = `${baseId}-panel-envs`;

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        index="03"
        title="Selected Work"
        subtitle="Case Studies"
        badge="Open Source & Systems"
      />

      {/* Flagship Case Study: RoomMate */}
      <Card className="rounded-2xl border-border bg-card overflow-hidden gap-0 py-0 shadow-xs">
        <CardHeader className="px-6 py-4 border-b border-border bg-muted/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 space-y-0">
          <div className="flex items-center gap-3 flex-wrap font-mono text-xs">
            <span className="font-semibold text-brand">01 · Flagship</span>
            <span className="text-muted-foreground" aria-hidden="true">/</span>
            <span className="text-foreground font-medium">{FEATURED_PROJECT.category}</span>
            {FEATURED_PROJECT.stats && (
              <>
                <span className="text-muted-foreground hidden sm:inline" aria-hidden="true">·</span>
                <span className="text-muted-foreground tabular-nums hidden sm:inline">
                  {FEATURED_PROJECT.stats}
                </span>
              </>
            )}
          </div>

          <div
            className="inline-flex items-center gap-1 p-1 rounded-lg bg-muted border border-border self-start sm:self-auto"
            role="tablist"
            aria-label="RoomMate inspection tabs"
          >
            <button
              id={archTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === "architecture"}
              aria-controls={archPanelId}
              onClick={() => setActiveTab("architecture")}
              className={`min-h-8 px-3 py-1 rounded-md font-mono text-xs cursor-pointer transition-colors ${
                activeTab === "architecture"
                  ? "bg-card text-foreground font-semibold shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              3-Layer Flow
            </button>
            {FEATURED_PROJECT.deployments && FEATURED_PROJECT.deployments.length > 0 && (
              <button
                id={envTabId}
                type="button"
                role="tab"
                aria-selected={activeTab === "deployments"}
                aria-controls={envPanelId}
                onClick={() => setActiveTab("deployments")}
                className={`min-h-8 px-3 py-1 rounded-md font-mono text-xs cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                  activeTab === "deployments"
                    ? "bg-card text-foreground font-semibold shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Globe size={12} className="text-brand" aria-hidden="true" />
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
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-prose">
              {FEATURED_PROJECT.tagline}
            </p>
          </div>

          {activeTab === "architecture" ? (
            <div
              id={archPanelId}
              role="tabpanel"
              aria-labelledby={archTabId}
              className="flex flex-col gap-4"
            >
              {FEATURED_PROJECT.systemSnapshot && (
                <div className="rounded-xl border border-border bg-muted/35 p-5 flex flex-col gap-4">
                  <div className="flex items-baseline justify-between flex-wrap gap-2">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground">
                      {FEATURED_PROJECT.systemSnapshot.title}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {FEATURED_PROJECT.systemSnapshot.summary}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {FEATURED_PROJECT.systemSnapshot.layers.map((layer, idx) => (
                      <div
                        key={layer.tier}
                        className="relative p-4 rounded-xl border border-border bg-card flex flex-col gap-2"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                          <span className="text-brand font-semibold">{layer.tier}</span>
                          <span className="text-muted-foreground">{layer.tech}</span>
                        </div>
                        <h4 className="font-bold text-sm text-foreground">{layer.title}</h4>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {layer.flow}
                        </p>

                        {idx < 2 && (
                          <div
                            aria-hidden="true"
                            className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full border border-border bg-card items-center justify-center text-muted-foreground"
                          >
                            <ArrowRight size={11} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div
              id={envPanelId}
              role="tabpanel"
              aria-labelledby={envTabId}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {FEATURED_PROJECT.deployments?.map((dep) => (
                <a
                  key={dep.name}
                  href={dep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-xl border border-border bg-muted/35 hover:bg-card hover:border-brand/50 transition-colors flex flex-col justify-between gap-4 group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-foreground group-hover:text-brand transition-colors">
                        {dep.name}
                      </span>
                      <span className="font-mono text-[11px] text-brand uppercase">
                        {dep.environment}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {dep.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-border font-mono text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                    <span className="truncate">{dep.url.replace("https://", "")}</span>
                    <ArrowUpRight size={14} className="shrink-0" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          )}
        </CardContent>

        <CardFooter className="px-6 sm:px-8 py-4 border-t border-border bg-muted/25 flex flex-wrap items-center justify-between gap-4">
          <div className="font-mono text-xs text-muted-foreground">
            <span className="text-foreground font-medium">Stack: </span>
            <span>{FEATURED_PROJECT.stack.join(" · ")}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {FEATURED_PROJECT.links.github && (
              <Button asChild size="default" className="h-10 px-4 text-xs">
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
              <Button asChild variant="outline" size="default" className="h-10 px-4 text-xs">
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
        {SECONDARY_PROJECTS.map((project, idx) => (
          <ProjectCard
            key={project.id}
            project={project}
            indexLabel={`0${idx + 2}`}
          />
        ))}
      </div>
    </div>
  );
}
