"use client";

import React from "react";
import { EXPERIENCE_DATA, LEADERSHIP_DATA } from "@/config";
import SectionHeader from "@/components/shared/SectionHeader";

export default function Experience() {
  return (
    <div className="rounded-xl bg-card/80 backdrop-blur-md border border-white/[0.08] p-6 sm:p-8 flex flex-col gap-8 shadow-2xl">
      <SectionHeader
        title="career.log"
        subtitle="Experiences"
        badge="2020 - 2026"
      />

      <div className="border-l border-white/15 pl-6 ml-2 flex flex-col gap-10">
        {/* Enterprise Experience Entries */}
        {EXPERIENCE_DATA.map((exp) => (
          <article key={exp.id} className="relative flex flex-col gap-3">
            <div
              className="absolute -left-7.75 top-1.5 w-3 h-3 rounded-full bg-cyan-400 border-4 border-background"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <h3 className="font-bold text-white text-base sm:text-lg text-balance">
                  {exp.company} — {exp.role}
                </h3>
                <span className="font-mono text-xs text-emerald-400">
                  {"// "}
                  {exp.statusBadge}
                </span>
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {exp.duration} · {exp.location}
              </span>
            </div>

            <div className="text-xs font-mono text-cyan-400">{exp.domain}</div>

            {/* Semantic Engineering Changelog List */}
            <ul className="space-y-2.5 pt-1">
              {exp.highlights.map((h, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed max-w-prose"
                >
                  <span
                    className="font-mono text-cyan-400 shrink-0 select-none mt-0.5"
                    aria-hidden="true"
                  >
                    &rsaquo;
                  </span>
                  <span>
                    <strong className="font-semibold text-white">{h.title}: </strong>
                    <span className="text-slate-300">
                      {h.emphasis ? (
                        <>
                          {h.description.split(h.emphasis)[0]}
                          <strong className="text-white font-semibold">{h.emphasis}</strong>
                          {h.description.split(h.emphasis)[1]}
                        </>
                      ) : (
                        h.description
                      )}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}

        {/* Leadership & Open Source Entries */}
        {LEADERSHIP_DATA.map((lead) => (
          <article
            key={lead.id}
            className="relative flex flex-col gap-2.5 pt-6 border-t border-white/12"
          >
            <div
              className="absolute -left-7.75 top-7 w-3 h-3 rounded-full bg-purple-400 border-4 border-background"
              aria-hidden="true"
            />

            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <h3 className="font-bold text-white text-base sm:text-lg">
                  {lead.organization} — {lead.title}
                </h3>
                {lead.badge && (
                  <span className="font-mono text-xs text-purple-300">
                    {"// "}
                    {lead.badge}
                  </span>
                )}
              </div>
              <span className="font-mono text-xs text-slate-400 tabular-nums">
                {lead.years}
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed max-w-prose pl-4 border-l border-white/12">
              {lead.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
