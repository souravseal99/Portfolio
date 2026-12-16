import React from "react";
import { EXPERIENCE_DATA, LEADERSHIP_DATA } from "@/config";
import SectionHeader from "@/components/shared/SectionHeader";
import { Separator } from "@/components/ui/separator";

export default function Experience() {
  return (
    <div className="flex flex-col gap-8">
      <SectionHeader
        index="02"
        title="Experience &amp; Leadership"
        subtitle="Career Ledger"
        badge="2021 — Present"
      />

      <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 flex flex-col gap-8 shadow-xs">
        {/* Enterprise Engineering Entries */}
        {EXPERIENCE_DATA.map((exp, idx) => (
          <React.Fragment key={exp.id}>
            {idx > 0 && <Separator />}
            <article className="grid grid-cols-1 md:grid-cols-[190px_1fr] gap-4 md:gap-8">
              {/* Pinned Left Metadata */}
              <div className="flex flex-col gap-1 font-mono text-xs">
                <span className="text-foreground font-semibold tabular-nums">
                  {exp.duration}
                </span>
                <span className="text-muted-foreground">{exp.location}</span>
                <span className="text-brand font-medium pt-1">
                  ● {exp.statusBadge}
                </span>
              </div>

              {/* Narrative & Engineering Impact */}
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
          </React.Fragment>
        ))}

        <Separator />

        {/* Community & Open Source Leadership */}
        <div className="flex flex-col gap-6">
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Open Source &amp; Mentorship
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LEADERSHIP_DATA.map((lead) => (
              <article
                key={lead.id}
                className="p-5 rounded-xl border border-border bg-muted/45 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap font-mono text-xs">
                    <span className="text-warm font-semibold">
                      {lead.badge || "Contributor"}
                    </span>
                    <span className="text-muted-foreground tabular-nums">
                      {lead.years}
                    </span>
                  </div>

                  <h3 className="font-bold text-foreground text-base">
                    {lead.organization} — {lead.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {lead.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
