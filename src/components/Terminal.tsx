"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { SITE_CONFIG, NAV_ITEMS } from "@/config";
import WindowHeader from "@/components/shared/WindowHeader";
import { Button } from "@/components/ui/button";

interface TerminalLine {
  type: "input" | "output" | "error" | "info";
  content: string | string[];
}

export default function Terminal() {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: "input", content: "whoami" },
    {
      type: "output",
      content: SITE_CONFIG.terminal.initialMessage,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const promptPrefix = `${SITE_CONFIG.terminal.user}@${SITE_CONFIG.terminal.host}:~$`;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const copyEmail = () => {
    navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const executeCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    let response: string | string[] = "";
    let type: "output" | "error" | "info" = "output";

    switch (trimmed) {
      case "whoami":
        response = [
          `${SITE_CONFIG.name} (${SITE_CONFIG.handle}) — ${SITE_CONFIG.role}`,
          `System: ${SITE_CONFIG.terminal.system}`,
          `Company: ${SITE_CONFIG.company}`,
          `Experience: ${SITE_CONFIG.yearsExperience} shipping enterprise systems`,
          `Community: Project Admin @ Winter of Code Social (2025 & 2026)`,
        ];
        break;
      case "uptime":
        response = [
          `Current Status: ${SITE_CONFIG.availability}`,
          `Location: ${SITE_CONFIG.location} · Timezone: ${SITE_CONFIG.timezone}`,
          `Response Time: < 24 hours`,
        ];
        break;
      case "stack":
        response = [
          "Frontend: React 19, Next.js 15, TypeScript, TanStack Query, TailwindCSS",
          "Backend: Node.js, Express.js, PostgreSQL, Prisma ORM, MongoDB, Redis",
          "DevOps: Docker, Linux (Debian), Git, GitHub Actions, Postman, CI/CD",
        ];
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "help":
        response = [
          "Available Commands:",
          "  whoami   - Developer background & system info",
          "  dmesg    - System boot & kernel logs",
          "  uptime   - Work availability & status",
          "  stack    - Production technology stack",
          "  contact  - Direct communication channels",
          "  clear    - Clear terminal output",
        ];
        break;
      case "dmesg":
      case "syslog":
        response = SITE_CONFIG.terminal.initialMessage;
        break;
      case "contact":
        response = [
          `Email:    ${SITE_CONFIG.email}`,
          `Twitter:  ${SITE_CONFIG.socials.twitter}`,
          `GitHub:   ${SITE_CONFIG.socials.github}`,
          `LinkedIn: ${SITE_CONFIG.socials.linkedin}`,
        ];
        break;
      case "ls":
        response = NAV_ITEMS.map((item) => item.name.replace("~/", "")).join("   ");
        break;
      default:
        response = `bash: ${trimmed}: command not found. Type 'help' for available commands.`;
        type = "error";
    }

    setHistory((prev) => [
      ...prev,
      { type: "input", content: cmdStr },
      { type, content: response },
    ]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      executeCommand(input);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* 1. Value Proposition & Headline */}
      <div className="flex flex-col gap-4 max-w-4xl">
        <p className="text-xs text-cyan-400 uppercase tracking-widest font-mono">
          {SITE_CONFIG.hero.eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.15] text-balance">
          {SITE_CONFIG.hero.headline}
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-prose leading-relaxed">
          {SITE_CONFIG.hero.elevatorPitch}
        </p>
      </div>

      {/* 2. Primary Recruiter Actions (Shadcn Button, 8px radius) */}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          asChild
          size="lg"
          className="h-11 px-5 text-xs tracking-wide shadow-[0_0_24px_rgba(6,182,212,0.2)]"
        >
          <a
            href={SITE_CONFIG.resumePdf}
            download={SITE_CONFIG.resumeDownloadName}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Download Resume (PDF)</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </Button>

        <Button
          onClick={copyEmail}
          type="button"
          variant="outline"
          size="lg"
          className="h-11 px-5 font-mono text-xs"
        >
          {copied ? (
            <Check size={14} className="text-emerald-400" aria-hidden="true" />
          ) : (
            <Copy size={14} className="text-cyan-400" aria-hidden="true" />
          )}
          <span>{copied ? "Copied to Clipboard" : `Copy Email: ${SITE_CONFIG.email}`}</span>
        </Button>
      </div>

      {/* 3. Interactive Debian Terminal Window (12px outer radius) */}
      <div className="w-full rounded-xl bg-card/85 backdrop-blur-md border border-white/[0.08] overflow-hidden shadow-2xl">
        <WindowHeader
          title={SITE_CONFIG.terminal.title}
          branch={SITE_CONFIG.terminal.branch}
        />

        {/* Terminal Body */}
        <div className="p-4 sm:p-6 flex flex-col gap-4">
          <div
            ref={scrollRef}
            aria-live="polite"
            aria-label="Terminal output"
            className="font-mono text-xs sm:text-sm flex flex-col gap-2 min-h-36 max-h-80 overflow-y-auto leading-relaxed custom-scrollbar"
          >
            {history.map((line, idx) => (
              <div key={idx} className="flex flex-col gap-1">
                {line.type === "input" ? (
                  <div className="flex items-center gap-2 text-cyan-400">
                    <span>{promptPrefix}</span>
                    <span className="text-white">{line.content}</span>
                  </div>
                ) : Array.isArray(line.content) ? (
                  <div
                    className={`flex flex-col gap-0.5 ${
                      line.type === "error" ? "text-red-400" : "text-slate-300"
                    }`}
                  >
                    {line.content.map((item, i) => (
                      <span key={i}>{item}</span>
                    ))}
                  </div>
                ) : (
                  <span className={line.type === "error" ? "text-red-400" : "text-slate-300"}>
                    {line.content}
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Interactive Input Form (16px mobile text prevents iOS zoom; clear focus ring) */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              executeCommand(input);
            }}
            className="flex items-center gap-2 pt-3 border-t border-white/[0.08] font-mono text-base sm:text-sm"
          >
            <label htmlFor="terminal-input" className="text-cyan-400 whitespace-nowrap text-xs sm:text-sm">
              {promptPrefix}
            </label>
            <input
              id="terminal-input"
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="type 'help', 'uptime', or click below..."
              aria-label="Terminal command input"
              className="w-full rounded-md bg-transparent border border-transparent px-2 py-1.5 text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 font-mono text-base sm:text-sm"
            />
          </form>

          {/* Preset Command Tokens (accessible min touch height + pointer cursor) */}
          <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
            {["whoami", "dmesg", "uptime", "stack", "clear"].map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => executeCommand(cmd)}
                className="min-h-9 min-w-11 px-3 py-1.5 rounded-lg cursor-pointer bg-slate-900 border border-white/[0.1] text-slate-200 hover:text-cyan-300 hover:border-cyan-400/50 hover:bg-slate-800 transition-colors"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
