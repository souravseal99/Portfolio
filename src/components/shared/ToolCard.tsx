import { ToolItem } from "@/config";

interface ToolCardProps {
  tool: ToolItem;
}

export function ToolCard({ tool }: ToolCardProps) {
  return (
    <div className="px-5 py-3.5 hover:bg-muted/35 transition-colors grid grid-cols-1 md:grid-cols-[200px_1fr_auto] items-baseline gap-1 md:gap-6">
      <span className="font-semibold text-foreground text-sm">
        {tool.name}
      </span>

      <span className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
        {tool.role}
      </span>

      {tool.usedIn.length > 0 && (
        <span className="font-mono text-[11px] text-muted-foreground md:text-right whitespace-normal md:whitespace-nowrap">
          {tool.usedIn.join(" · ")}
        </span>
      )}
    </div>
  );
}
