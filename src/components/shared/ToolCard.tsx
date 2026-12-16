import { ToolItem } from "@/config";

interface ToolCardProps {
  tool: ToolItem;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <div className="px-4 py-3.5 hover:bg-muted/35 transition-colors flex flex-col gap-1">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-semibold text-foreground text-sm">
          {tool.name}
        </span>
      </div>

      <div className="text-xs text-muted-foreground leading-relaxed">
        {tool.role}
      </div>

      {tool.usedIn.length > 0 && (
        <div className="pt-0.5 font-mono text-[11px] leading-relaxed">
          <span className="text-muted-foreground">Used in: </span>
          <span className="text-foreground font-medium">
            {tool.usedIn.join(", ")}
          </span>
        </div>
      )}
    </div>
  );
}
