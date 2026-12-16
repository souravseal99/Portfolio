import { ToolItem } from "@/config";

interface ToolCardProps {
  tool: ToolItem;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <div className="p-3.5 rounded-xl bg-muted/40 border border-border hover:border-foreground/25 transition-colors flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-semibold text-foreground text-sm">
          {tool.name}
        </span>
        <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider shrink-0">
          {tool.category}
        </span>
      </div>

      <div className="text-xs text-muted-foreground leading-relaxed">
        {tool.role}
      </div>

      {tool.usedIn.length > 0 && (
        <div className="pt-1 font-mono text-[11px] leading-relaxed">
          <span className="text-muted-foreground">Used in: </span>
          <span className="text-foreground font-medium">
            {tool.usedIn.join(", ")}
          </span>
        </div>
      )}
    </div>
  );
}
