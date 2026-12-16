"use client";

import { SITE_CONFIG } from "@/config";
import { Github, Linkedin, Twitter, Heart } from "lucide-react";

function DiscordIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-14 border-t border-white/[0.08] relative bg-black/25">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-6">
        {/* Social Links (>=44x44px hit area, >=4.5:1 contrast, no scale jitter) */}
        <div className="flex items-center gap-4">
          <SocialLink
            href={SITE_CONFIG.socials.github}
            icon={<Github size={20} aria-hidden="true" />}
            label="GitHub"
          />
          <SocialLink
            href={SITE_CONFIG.socials.linkedin}
            icon={<Linkedin size={20} aria-hidden="true" />}
            label="LinkedIn"
          />
          <SocialLink
            href={SITE_CONFIG.socials.twitter}
            icon={<Twitter size={20} aria-hidden="true" />}
            label="Twitter (X)"
          />
          <SocialLink
            href={SITE_CONFIG.socials.discord}
            icon={<DiscordIcon />}
            label="Discord"
          />
        </div>

        {/* Accessible Contrast Credit */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-slate-400">
            <span>Built with precision by</span>
            <span className="text-white font-semibold">{SITE_CONFIG.name}</span>
            <Heart
              size={14}
              aria-hidden="true"
              className="text-cyan-400 fill-cyan-400/20 motion-reduce:animate-none"
            />
          </div>
          <div className="text-[11px] font-mono text-slate-400">
            &copy; {currentYear} {"//"} {SITE_CONFIG.handle} · Digital Portfolio
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="min-w-11 min-h-11 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-white/5 transition-colors"
    >
      {icon}
    </a>
  );
}
