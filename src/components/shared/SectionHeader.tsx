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
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div className="flex flex-col gap-1.5">
          {subtitle && (
            <span className="font-mono text-xs text-brand font-semibold uppercase tracking-wider">
              {subtitle}
            </span>
          )}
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
