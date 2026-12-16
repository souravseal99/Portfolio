"use client";

import React, { useState, useId } from "react";
import { ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECT, SECONDARY_PROJECTS } from "@/config";
import SectionHeader from "@/components/shared/SectionHeader";
import WindowHeader from "@/components/shared/WindowHeader";
import ProjectCard from "@/components/shared/ProjectCard";
import { Button } from "@/components/ui/button";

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
        title="projects.ide"
        subtitle="Featured & Systems"
        badge="workspace: main"
      />

      {/* Part A: Featured Project Spotlight (Full-Width IDE Window, 12px radius) */}
      <div className="rounded-xl bg-card/80 backdrop-blur-md border border-white/[0.08] overflow-hidden shadow-2xl">
        <WindowHeader
          title={FEATURED_PROJECT.fileName}
          branch={`branch: main · ${FEATURED_PROJECT.stats || ""}`}
          extra={
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="RoomMate view selector"
            >
              <button
                id={archTabId}
                type="button"
                role="tab"
                aria-selected={activeTab === "architecture"}
                aria-controls={archPanelId}
                onClick={() => setActiveTab("architecture")}
                className={`min-h-9 px-3 py-1.5 rounded-lg font-mono text-xs cursor-pointer transition-colors ${
                  activeTab === "architecture"
                    ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/35"
                    : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                }`}
              >
                Architecture
              </button>
              {FEATURED_PROJECT.deployments && FEATURED_PROJECT.deployments.length > 0 && (
                <button
                  id={envTabId}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "deployments"}
                  aria-controls={envPanelId}
                  onClick={() => setActiveTab("deployments")}
                  className={`min-h-9 px-3 py-1.5 rounded-lg font-mono text-xs cursor-pointer transition-colors flex items-center gap-1.5 ${
                    activeTab === "deployments"
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/35"
                      : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>Live Envs ({FEATURED_PROJECT.deployments.length})</span>
                </button>
              )}
            </div>
          }
        />

        {/* Tab 1: Architecture & Impact View */}
        {activeTab === "architecture" ? (
          <div
            id={archPanelId}
            role="tabpanel"
            aria-labelledby={archTabId}
            className="p-6 sm:p-8 flex flex-col gap-6"
          >
            <div className="space-y-2">
              <div className="flex items-baseline gap-3 flex-wrap">
                <h3 className="font-bold text-white text-lg sm:text-xl text-balance">
                  {FEATURED_PROJECT.title}
                </h3>
                <span className="font-mono text-xs text-slate-400">
                  {"// "}
                  {FEATURED_PROJECT.category}
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-prose">
                {FEATURED_PROJECT.tagline}
              </p>
            </div>

            {/* Architecture Highlights Trio (8px inner radius) */}
            {FEATURED_PROJECT.architectureTrio && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {FEATURED_PROJECT.architectureTrio.map((h, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-lg bg-slate-900/60 border border-white/[0.08] flex flex-col gap-1.5"
                  >
                    <h4 className="text-sm font-semibold text-white">{h.title}</h4>
                    <p className="text-sm text-slate-300 leading-relaxed">{h.description}</p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08]">
              <div className="font-mono text-xs text-slate-300">
                <span className="text-slate-400">Stack: </span>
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
                      <span>Live Demo</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Tab 2: Live Deployments & Health Monitor */
          <div
            id={envPanelId}
            role="tabpanel"
            aria-labelledby={envTabId}
            className="p-6 sm:p-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1.5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                Infrastructure &amp; Health Monitoring
              </h3>
              <p className="text-sm text-slate-300 max-w-prose leading-relaxed">
                Active deployments for RoomMate maintained across production, continuous nightly staging, and public uptime monitoring.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {FEATURED_PROJECT.deployments?.map((dep) => (
                <a
                  key={dep.name}
                  href={dep.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-lg bg-slate-900/60 border border-white/[0.08] hover:border-cyan-500/45 transition-colors flex flex-col justify-between gap-4 group"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-bold text-sm transition-colors ${
                          dep.environment === "production"
                            ? "text-emerald-400"
                            : dep.environment === "nightly"
                            ? "text-cyan-400"
                            : "text-purple-300"
                        }`}
                      >
                        {dep.name}
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {dep.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/[0.06] text-xs font-mono text-slate-400 group-hover:text-cyan-300 transition-colors">
                    <span className="truncate">{dep.url.replace("https://", "")}</span>
                    <ArrowUpRight size={14} className="shrink-0" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Part B: Uniform 2-Column Grid for Secondary Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SECONDARY_PROJECTS.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
