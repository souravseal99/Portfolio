import React from "react";
import { EXPERIENCE_DATA, LEADERSHIP_DATA } from "@/config";
import SectionHeader from "@/components/shared/SectionHeader";

export default function Experience() {
  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        index="02"
        title="Experience &amp; Leadership"
        subtitle="Career Ledger"
        badge="2021 — Present"
      />

      {/* Open Editorial Ledger (Zero outer card wrapper, pure hairline dividers) */}
      <div className="flex flex-col divide-y divide-border">
        {EXPERIENCE_DATA.map((exp) => (
          <article
            key={exp.id}
            className="pb-8 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-8"
          >
            <div className="flex flex-col gap-1 font-mono text-xs pt-0.5">
              <span className="text-foreground font-semibold tabular-nums">
                {exp.duration}
              </span>
              <span className="text-muted-foreground">{exp.location}</span>
              <span className="text-brand font-medium pt-1">
                {exp.statusBadge}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  {exp.company} — {exp.role}
                </h3>
                <p className="font-mono text-xs text-muted-foreground pt-1">
                  {exp.domain}
                </p>
              </div>

              <ul className="space-y-2.5 pt-1">
                {exp.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed max-w-prose"
                  >
                    <span
                      className="font-mono text-brand shrink-0 select-none mt-0.5"
                      aria-hidden="true"
                    >
                      &rsaquo;
                    </span>
                    <span>
                      <strong className="font-semibold text-foreground">
                        {h.title}:{" "}
                      </strong>
                      {h.emphasis ? (
                        <>
                          {h.description.split(h.emphasis)[0]}
                          <strong className="text-foreground font-medium">
                            {h.emphasis}
                          </strong>
                          {h.description.split(h.emphasis)[1]}
                        </>
                      ) : (
                        h.description
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        {/* Community & Open Source Leadership Rows */}
        {LEADERSHIP_DATA.map((lead) => (
          <article
            key={lead.id}
            className="py-6 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-[180px_1fr] gap-2 md:gap-8"
          >
            <div className="flex flex-col gap-1 font-mono text-xs pt-0.5">
              <span className="text-foreground font-medium tabular-nums">
                {lead.years}
              </span>
              <span className="text-warm font-medium">
                {lead.badge || "Open Source"}
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <h3 className="font-bold text-foreground text-base">
                {lead.organization} — {lead.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-prose">
                {lead.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
