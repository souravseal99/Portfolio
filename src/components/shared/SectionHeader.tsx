import React from "react";
import { Separator } from "@/components/ui/separator";

interface SectionHeaderProps {
  index?: string;
  title: string;
  subtitle?: string;
  badge?: string;
  description?: string;
  action?: React.ReactNode;
}

export default function SectionHeader({
  index,
  title,
  subtitle,
  badge,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5 font-mono text-xs text-muted-foreground uppercase tracking-wider">
            {index && <span className="text-brand font-semibold tabular-nums">{index}</span>}
            {index && subtitle && <span aria-hidden="true">/</span>}
            {subtitle && <span>{subtitle}</span>}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground text-balance">
            {title}
          </h2>
          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed max-w-prose">
              {description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          {action}
          {badge && (
            <span className="font-mono text-xs text-muted-foreground tabular-nums">
              {badge}
            </span>
          )}
        </div>
      </div>

      <Separator />
    </div>
  );
}
