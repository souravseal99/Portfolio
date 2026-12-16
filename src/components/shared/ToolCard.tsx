import { ToolItem } from "@/config";

interface ToolCardProps {
  tool: ToolItem;
  hoverBorderClass?: string;
}

export function ToolCard({ tool, hoverBorderClass = "hover:border-white/25" }: ToolCardProps) {
  return (
    <div
      className={`p-3.5 rounded-lg bg-slate-900/60 border border-white/[0.08] ${hoverBorderClass} transition-colors flex flex-col gap-1.5`}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-bold text-white text-xs sm:text-sm">
          {tool.name}
        </span>
        <span className="font-mono text-[11px] text-slate-400 uppercase tracking-wider shrink-0">
          {tool.category}
        </span>
      </div>

      <div className="font-mono text-xs text-slate-300">{tool.role}</div>

      {tool.usedIn.length > 0 && (
        <div className="pt-1 text-[11px] font-mono leading-relaxed">
          <span className="text-slate-400">Used in: </span>
          <span className="text-slate-300">{tool.usedIn.join(", ")}</span>
        </div>
      )}
    </div>
  );
}
