import { ToolCategory, ToolCategoryConfig, ToolItem } from "@/config";
import { ToolCard } from "./ToolCard";

interface ToolCategoryCardProps {
  category: ToolCategoryConfig;
  tools: ToolItem[];
}

const CATEGORY_TITLE_ACCENT: Record<ToolCategory, string> = {
  frontend: "text-brand",
  backend: "text-warm",
  devops: "text-emerald-700 dark:text-emerald-400",
};

export function ToolCategoryCard({ category, tools }: ToolCategoryCardProps) {
  return (
    <div className="rounded-xl bg-card border border-border overflow-hidden flex flex-col shadow-xs">
      <div className="px-5 py-3 border-b border-border bg-muted/30 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h3
            className={`font-mono text-xs uppercase tracking-wider font-semibold ${CATEGORY_TITLE_ACCENT[category.id]}`}
          >
            {category.title}
          </h3>
        </div>
        <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
          {tools.length} {tools.length === 1 ? "tool" : "tools"}
        </span>
      </div>

      <div className="flex flex-col divide-y divide-border">
        {tools.length > 0 ? (
          tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)
        ) : (
          <div className="py-6 px-5 text-center text-xs font-mono text-muted-foreground">
            No matching tools in {category.title}
          </div>
        )}
      </div>
    </div>
  );
}
