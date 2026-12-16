import React from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectItem } from "@/config/projects.config";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

interface ProjectCardProps {
  project: ProjectItem;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="rounded-xl bg-card/80 border-white/[0.08] overflow-hidden justify-between gap-0 py-0 shadow-xl">
      {/* File Header */}
      <CardHeader className="px-5 py-3 bg-[#0B0F19] border-b border-white/[0.08] flex-row items-center justify-between space-y-0 font-mono text-xs gap-2">
        <span className="text-cyan-400 font-medium truncate">{project.fileName}</span>
        <span className="text-slate-400 shrink-0">{"// "}{project.category}</span>
      </CardHeader>

      {/* Body */}
      <CardContent className="p-6 flex-1 flex flex-col gap-4">
        <div className="space-y-2">
          <h3 className="font-bold text-white text-base sm:text-lg text-balance">
            {project.title}
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed max-w-prose">
            {project.tagline}
          </p>
        </div>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="text-sm text-slate-400 space-y-1.5 list-disc pl-4 leading-relaxed">
            {project.highlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}
      </CardContent>

      {/* Footer Actions */}
      <CardFooter className="px-6 py-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <span className="text-slate-400">{project.stack.join(" · ")}</span>

        <div className="flex items-center gap-2">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-9 px-2.5 py-1.5 rounded-lg text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
          {project.links.live && project.links.live !== project.links.github && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-9 px-2.5 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
