"use client";

import React, { useState, useMemo, useId } from "react";
import { Search } from "lucide-react";
import { TOOLS_CONFIG, CORE_DAILY_DRIVERS, TOOL_CATEGORIES, ToolCategory } from "@/config";
import { ToolCategoryCard } from "@/components/shared/ToolCategoryCard";
import SectionHeader from "@/components/shared/SectionHeader";

export default function Skills() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | ToolCategory>("all");
  const searchInputId = useId();

  const filtered = useMemo(() => {
    let base = TOOLS_CONFIG;
    if (selectedCategory !== "all") {
      base = base.filter((t) => t.category === selectedCategory);
    }
    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.role.toLowerCase().includes(q) ||
        t.usedIn.some((u) => u.toLowerCase().includes(q))
    );
  }, [search, selectedCategory]);

  const visibleCategories =
    selectedCategory === "all"
      ? TOOL_CATEGORIES
      : TOOL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        index="04"
        title="Stack &amp; Tooling"
        subtitle="Technical Index"
        description="Categorized production stack with verified enterprise and project usage."
        action={
          <div className="relative w-full sm:w-68">
            <label htmlFor={searchInputId} className="sr-only">
              Filter tools by name, role, or project
            </label>
            <Search
              size={14}
              aria-hidden="true"
              className="text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              id={searchInputId}
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter tool or project..."
              className="w-full min-h-9 pl-9 pr-3 py-1.5 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground font-mono text-base sm:text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        }
      />

      <p className="sr-only" aria-live="polite">
        {search.trim() || selectedCategory !== "all"
          ? `Showing ${filtered.length} ${filtered.length === 1 ? "tool" : "tools"}`
          : ""}
      </p>

      {/* Core Daily Drivers: Balanced 2x2 Hairline Grid (Zero squished 4-col wraps) */}
      {!search.trim() && selectedCategory === "all" && (
        <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xs">
          <div className="px-5 py-2.5 border-b border-border bg-muted/30 flex items-center justify-between font-mono text-[11px]">
            <span className="uppercase tracking-wider text-brand font-semibold">
              Core Daily Drivers
            </span>
            <span className="text-muted-foreground">Primary Stack</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border">
            {CORE_DAILY_DRIVERS.map((tool) => (
              <div key={tool.id} className="p-4 sm:px-5 bg-card flex items-baseline justify-between gap-4">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-bold text-foreground text-sm">{tool.name}</span>
                  <span className="text-xs text-muted-foreground">{tool.role}</span>
                </div>
                <span className="font-mono text-[11px] text-muted-foreground uppercase shrink-0">
                  {tool.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Segmented Category Filter */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter stack by category">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          aria-pressed={selectedCategory === "all"}
          className={`min-h-9 px-3.5 py-1.5 rounded-lg font-mono text-xs cursor-pointer transition-colors border ${
            selectedCategory === "all"
              ? "bg-primary text-primary-foreground border-primary font-semibold"
              : "bg-card text-muted-foreground border-border hover:text-foreground"
          }`}
        >
          All ({TOOLS_CONFIG.length})
        </button>
        {TOOL_CATEGORIES.map((cat) => {
          const count = TOOLS_CONFIG.filter((t) => t.category === cat.id).length;
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              aria-pressed={active}
              className={`min-h-9 px-3.5 py-1.5 rounded-lg font-mono text-xs cursor-pointer transition-colors border ${
                active
                  ? "bg-primary text-primary-foreground border-primary font-semibold"
                  : "bg-card text-muted-foreground border-border hover:text-foreground"
              }`}
            >
              {cat.title} ({count})
            </button>
          );
        })}
      </div>

      {/* Uniform Full-Width Category Spec Tables */}
      <div className="flex flex-col gap-5">
        {visibleCategories.map((category) => (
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
