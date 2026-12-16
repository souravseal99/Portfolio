import React from "react";
import { Separator } from "@/components/ui/separator";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  description?: string;
  action?: React.ReactNode;
}

export default function SectionHeader({
  title,
  subtitle,
  badge,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-3 flex-wrap">
            <h2 className="font-mono text-xl sm:text-2xl font-semibold text-white text-balance">
              {title}
            </h2>
            {subtitle && (
              <span className="font-mono text-xs text-slate-400">/ {subtitle}</span>
            )}
          </div>
          {description && (
            <p className="text-sm text-slate-400 leading-relaxed max-w-prose">
              {description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          {action}
          {badge && (
            <span className="font-mono text-xs text-slate-400">
              {"// "}
              {badge}
            </span>
          )}
        </div>
      </div>

      <Separator className="bg-white/[0.08]" />
    </div>
  );
}
