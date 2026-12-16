"use client";

import React, { useState, useMemo, useId } from "react";
import { Search, Globe, Cpu, Layers, Package } from "lucide-react";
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
          <div className="relative w-full sm:w-72">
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
              className="w-full min-h-10 pl-9 pr-3 py-2 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground font-mono text-base sm:text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
        }
      />

      <p className="sr-only" aria-live="polite">
        {search.trim() || selectedCategory !== "all"
          ? `Showing ${filtered.length} ${filtered.length === 1 ? "tool" : "tools"}`
          : ""}
      </p>

      {/* Core Daily Drivers Strip */}
      {!search.trim() && selectedCategory === "all" && (
        <div className="rounded-2xl border border-border bg-card p-5 flex flex-col gap-4 shadow-xs">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-brand font-semibold">
              Core Daily Drivers
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              Primary Production Stack
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CORE_DAILY_DRIVERS.map((tool) => (
              <div
                key={tool.id}
                className="p-3.5 rounded-xl bg-muted/45 border border-border flex items-center gap-3"
              >
                {tool.id === "react-next" && <Globe size={18} aria-hidden="true" className="text-brand shrink-0" />}
                {tool.id === "typescript" && <Cpu size={18} aria-hidden="true" className="text-brand shrink-0" />}
                {tool.id === "node-express" && <Layers size={18} aria-hidden="true" className="text-warm shrink-0" />}
                {tool.id === "postgresql" && <Package size={18} aria-hidden="true" className="text-warm shrink-0" />}
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-foreground text-sm truncate">{tool.name}</span>
                  <span className="text-xs text-muted-foreground truncate">{tool.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Filter Bar */}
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

      {/* Categorized Spec Matrix */}
      <div
        className={`grid grid-cols-1 gap-6 ${
          visibleCategories.length === 1 ? "md:grid-cols-1" : "md:grid-cols-3"
        }`}
      >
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
