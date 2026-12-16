"use client";

import React, { useState, useMemo, useId } from "react";
import { Search, Globe, Cpu, Layers, Package } from "lucide-react";
import { TOOLS_CONFIG, CORE_DAILY_DRIVERS, TOOL_CATEGORIES } from "@/config";
import { ToolCategoryCard } from "@/components/shared/ToolCategoryCard";
import SectionHeader from "@/components/shared/SectionHeader";

export default function Skills() {
  const [search, setSearch] = useState("");
  const searchInputId = useId();

  const filtered = useMemo(() => {
    if (!search.trim()) return TOOLS_CONFIG;
    const q = search.toLowerCase();
    return TOOLS_CONFIG.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.role.toLowerCase().includes(q) ||
        t.usedIn.some((u) => u.toLowerCase().includes(q))
    );
  }, [search]);

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="tech_arsenal.json"
        subtitle="Single Source of Truth"
        description="Categorized production stack with verified project and enterprise usage."
        action={
          <div className="relative w-full sm:w-80">
            <label htmlFor={searchInputId} className="sr-only">
              Filter tools by name, role, or project
            </label>
            <Search
              size={14}
              aria-hidden="true"
              className="text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              id={searchInputId}
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="filter by tool, role, or project..."
              className="w-full min-h-10 pl-9 pr-3 py-2 rounded-lg bg-slate-950/90 border border-white/[0.12] text-white placeholder:text-slate-400 font-mono text-base sm:text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus:border-cyan-400"
            />
          </div>
        }
      />

      {/* Screen reader live announcement for filter results */}
      <p className="sr-only" aria-live="polite">
        {search.trim()
          ? `Showing ${filtered.length} ${filtered.length === 1 ? "tool" : "tools"} matching ${search.trim()}`
          : ""}
      </p>

      {/* 4 Core Daily Drivers Banner (12px outer / 8px inner radius) */}
      {!search.trim() && (
        <div className="p-4 sm:p-5 rounded-xl bg-cyan-950/20 border border-cyan-500/30 flex flex-col gap-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400 font-medium">
              Core Daily Drivers
            </span>
            <span className="font-mono text-xs text-slate-300">
              Primary Enterprise &amp; Project Stack
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CORE_DAILY_DRIVERS.map((tool) => (
              <div
                key={tool.id}
                className="p-3 rounded-lg bg-slate-950/85 border border-white/[0.08] flex items-center gap-3"
              >
                {tool.id === "react-next" && <Globe size={18} aria-hidden="true" className="text-cyan-400 shrink-0" />}
                {tool.id === "typescript" && <Cpu size={18} aria-hidden="true" className="text-blue-400 shrink-0" />}
                {tool.id === "node-express" && <Layers size={18} aria-hidden="true" className="text-emerald-400 shrink-0" />}
                {tool.id === "postgresql" && <Package size={18} aria-hidden="true" className="text-purple-400 shrink-0" />}
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-white text-xs sm:text-sm truncate">{tool.name}</span>
                  <span className="font-mono text-[11px] text-slate-400 truncate">{tool.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Dynamically Mapped 3-Column Categorized Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TOOL_CATEGORIES.map((category) => (
          <ToolCategoryCard
            key={category.id}
            category={category}
            tools={filtered.filter((t) => t.category === category.id)}
          />
        ))}
      </div>
    </div>
  );
}
