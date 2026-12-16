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
    <div className="rounded-2xl bg-card border border-border p-5 flex flex-col gap-3.5 shadow-xs">
      <div className="flex items-center justify-between pb-2.5 border-b border-border">
        <h3
          className={`font-mono text-xs uppercase tracking-wider font-semibold ${CATEGORY_TITLE_ACCENT[category.id]}`}
        >
          {category.title}
        </h3>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {tools.length} {tools.length === 1 ? "tool" : "tools"}
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        {tools.length > 0 ? (
          tools.map((tool) => <ToolCard key={tool.id} tool={tool} />)
        ) : (
          <div className="py-6 text-center text-xs font-mono text-muted-foreground border border-dashed border-border rounded-xl">
            No matching tools in this category
          </div>
        )}
      </div>
    </div>
  );
}
