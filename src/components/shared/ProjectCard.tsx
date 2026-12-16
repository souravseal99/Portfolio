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
  indexLabel?: string;
}

export default function ProjectCard({ project, indexLabel }: ProjectCardProps) {
  return (
    <Card className="rounded-xl bg-card border-border overflow-hidden justify-between gap-0 py-0 shadow-xs hover:border-foreground/25 transition-colors">
      <CardHeader className="px-6 pt-5 pb-3 flex-row items-center justify-between space-y-0 font-mono text-xs gap-2">
        <span className="text-brand font-semibold truncate">
          {indexLabel ? `${indexLabel} · ` : ""}
          {project.category}
        </span>
        <span className="text-muted-foreground shrink-0">{project.fileName}</span>
      </CardHeader>

      <CardContent className="px-6 pb-5 flex-1 flex flex-col gap-3.5">
        <div className="space-y-1.5">
          <h3 className="font-bold text-foreground text-lg text-balance">
            {project.title}
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-prose">
            {project.tagline}
          </p>
        </div>

        {project.highlights && project.highlights.length > 0 && (
          <ul className="text-sm text-muted-foreground space-y-1.5 list-disc pl-4 leading-relaxed">
            {project.highlights.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        )}
      </CardContent>

      <CardFooter className="px-6 py-3.5 border-t border-border flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <span className="text-muted-foreground">{project.stack.join(" · ")}</span>

        <div className="flex items-center gap-2">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-9 px-2.5 py-1.5 rounded-lg text-foreground font-medium hover:text-brand hover:bg-muted transition-colors"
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
              className="inline-flex items-center gap-1 min-h-9 px-2.5 py-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <span>Live</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
