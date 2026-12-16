"use client";

import React, { useState, useId } from "react";
import { ArrowUpRight, Globe } from "lucide-react";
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
      <Card className="rounded-xl border-border bg-card overflow-hidden gap-0 py-0 shadow-xs">
        <CardHeader className="px-6 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 space-y-0">
          <div className="flex items-center gap-2.5 flex-wrap font-mono text-xs">
            <span className="font-semibold text-brand whitespace-nowrap">01 · Flagship</span>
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
              id={archTabId}
              type="button"
              role="tab"
              aria-selected={activeTab === "architecture"}
              aria-controls={archPanelId}
              onClick={() => setActiveTab("architecture")}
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
                id={envTabId}
                type="button"
                role="tab"
                aria-selected={activeTab === "deployments"}
                aria-controls={envPanelId}
                onClick={() => setActiveTab("deployments")}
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
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-prose">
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
                    <span className="text-xs sm:text-sm text-muted-foreground">
                      {FEATURED_PROJECT.systemSnapshot.summary}
                    </span>
                  </div>

                  {/* Uniform 3-Column Spec Grid: Tier top, Title, Body flex-1, Tech baseline pinned */}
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

                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-1">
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
              className="rounded-xl border border-border overflow-hidden grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border bg-muted/20"
            >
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

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed flex-1">
                    {dep.description}
                  </p>

                  <div className="flex items-center justify-between gap-2 pt-3 border-t border-border/70 font-mono text-[11px] text-muted-foreground group-hover:text-foreground transition-colors">
                    <span className="truncate">{dep.url.replace("https://", "")}</span>
                    <ArrowUpRight size={13} className="shrink-0" aria-hidden="true" />
                  </div>
                </a>
              ))}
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
