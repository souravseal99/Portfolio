"use client";

import { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";

function subscribeToTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const isDark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("portfolio-v2-theme", nextDark ? "dark" : "light");
    } catch {
      // ignore storage failure
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to Paper light mode" : "Switch to Ink dark mode"}
      className={`inline-flex items-center justify-center gap-2 min-h-9 rounded-lg border border-border bg-card text-foreground hover:bg-accent transition-colors cursor-pointer font-mono text-xs ${
        compact ? "min-w-9 px-2.5" : "px-3"
      }`}
    >
      {isDark ? (
        <>
          <Sun size={14} aria-hidden="true" className="text-warm" />
          {!compact && <span>Paper</span>}
        </>
      ) : (
        <>
          <Moon size={14} aria-hidden="true" className="text-brand" />
          {!compact && <span>Ink</span>}
        </>
      )}
    </button>
  );
}
