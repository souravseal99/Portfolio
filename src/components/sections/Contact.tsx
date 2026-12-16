"use client";

import React, { useState, useRef } from "react";
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  Twitter,
  MapPin,
  Clock,
  ArrowUpRight,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG } from "@/config";
import SectionHeader from "@/components/shared/SectionHeader";
import { sendContactEmail } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";

type FormFields = {
  name: string;
  email: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormFields, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: keyof FormFields, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === "name") {
    if (!trimmed) return "Please enter your name.";
  }
  if (field === "email") {
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_PATTERN.test(trimmed)) return "Enter a valid email address (e.g. alex@company.com).";
  }
  if (field === "message") {
    if (!trimmed) return "Please include a short note or inquiry.";
  }
  return undefined;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<FormFields>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormFields, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const copyEmail = () => {
    navigator.clipboard.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFieldChange = (field: keyof FormFields, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    // Clear existing field error as soon as the value becomes valid
    if (errors[field]) {
      const nextError = validateField(field, value);
      setErrors((prev) => {
        const updated = { ...prev };
        if (nextError) updated[field] = nextError;
        else delete updated[field];
        return updated;
      });
    }
  };

  const handleFieldBlur = (field: keyof FormFields) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    if (!formState[field].trim()) return; // Avoid premature error before entry; submit checks empty required fields
    const err = validateField(field, formState[field]);
    setErrors((prev) => {
      const updated = { ...prev };
      if (err) updated[field] = err;
      else delete updated[field];
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: FieldErrors = {};
    (["name", "email", "message"] as (keyof FormFields)[]).forEach((field) => {
      const err = validateField(field, formState[field]);
      if (err) nextErrors[field] = err;
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setTouched({ name: true, email: true, message: true });
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setStatus("loading");
    setFeedbackMessage("");

    try {
      const res = await sendContactEmail({
        name: formState.name.trim(),
        email: formState.email.trim(),
        message: formState.message.trim(),
      });
      if (res.success) {
        setStatus("success");
        setFeedbackMessage(res.message);
        setFormState({ name: "", email: "", message: "" });
        setErrors({});
        setTouched({});
        setTimeout(() => {
          setStatus("idle");
          setFeedbackMessage("");
        }, 6000);
      } else {
        setStatus("error");
        setFeedbackMessage(res.message);
      }
    } catch {
      setStatus("error");
      setFeedbackMessage("Network error: Failed to dispatch message. Please use direct email.");
    }
  };

  const errorEntries = Object.entries(errors) as [keyof FormFields, string][];
  const fieldIds: Record<keyof FormFields, string> = {
    name: "contact-name",
    email: "contact-email",
    message: "contact-message",
  };

  return (
    <div className="rounded-xl bg-card/80 backdrop-blur-md border border-white/[0.08] p-6 sm:p-8 flex flex-col gap-8 shadow-2xl">
      <SectionHeader
        title="connect.sh"
        subtitle="Direct Channels"
        badge="status: open"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Direct Developer Channels */}
        <div className="flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h3 className="font-bold text-white text-lg">Direct Reach &amp; Collaboration</h3>
            <p className="text-sm text-slate-300 leading-relaxed max-w-prose">
              Available for full-time engineering roles, high-throughput backend architecture, or open-source initiatives.
            </p>

            <div className="space-y-3 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={copyEmail}
                className="w-full sm:w-auto h-11 justify-between gap-3 px-4 font-mono text-xs"
              >
                <span className="flex items-center gap-2">
                  <Mail size={15} className="text-cyan-400" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </span>
                {copied ? (
                  <Check size={14} className="text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy size={14} className="text-slate-400" aria-hidden="true" />
                )}
              </Button>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-300 pt-1">
                <span className="flex items-center gap-1.5">
                  <MapPin size={13} className="text-slate-400" aria-hidden="true" />
                  {SITE_CONFIG.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={13} className="text-slate-400" aria-hidden="true" />
                  {SITE_CONFIG.timezone}
                </span>
              </div>
            </div>
          </div>

          {/* Social Links (44px-friendly touch targets, SVG aria-hidden) */}
          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-white/[0.08] text-xs font-mono">
            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 rounded-lg bg-slate-900 border border-white/[0.1] text-slate-200 hover:text-white hover:border-cyan-400/50 transition-colors"
            >
              <Github size={14} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 rounded-lg bg-slate-900 border border-white/[0.1] text-slate-200 hover:text-white hover:border-cyan-400/50 transition-colors"
            >
              <Linkedin size={14} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={SITE_CONFIG.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 rounded-lg bg-slate-900 border border-white/[0.1] text-slate-200 hover:text-white hover:border-cyan-400/50 transition-colors"
            >
              <Twitter size={14} aria-hidden="true" />
              <span>Twitter (X)</span>
            </a>
          </div>
        </div>

        {/* Right Column: Accessible Form wired to Resend Server Action */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 text-xs">
          {/* Focusable Validation Error Summary (WCAG) */}
          {errorEntries.length > 0 && (
            <div
              ref={errorSummaryRef}
              tabIndex={-1}
              role="alert"
              aria-labelledby="contact-error-summary-title"
              className="p-3.5 rounded-lg bg-red-950/35 border border-red-500/40 text-red-200 space-y-1.5 outline-none"
            >
              <h4 id="contact-error-summary-title" className="font-mono text-xs font-semibold text-red-300">
                Please fix the following before sending:
              </h4>
              <ul className="list-disc pl-4 space-y-1 text-xs">
                {errorEntries.map(([field, msg]) => (
                  <li key={field}>
                    <a href={`#${fieldIds[field]}`} className="underline hover:text-white">
                      {msg}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-name" className="font-mono text-xs text-slate-300">
              Name <span className="text-cyan-400" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              disabled={status === "loading"}
              value={formState.name}
              onChange={(e) => handleFieldChange("name", e.target.value)}
              onBlur={() => handleFieldBlur("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="e.g. Alex Rivera"
              className={`w-full min-h-11 px-3.5 py-2.5 rounded-lg bg-slate-900 border font-mono text-base sm:text-xs text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:opacity-50 ${
                errors.name ? "border-red-500/70" : "border-white/[0.12] focus:border-cyan-400"
              }`}
            />
            {touched.name && errors.name && (
              <p id="contact-name-error" className="text-xs text-red-400 font-mono">
                {errors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-email" className="font-mono text-xs text-slate-300">
              Email <span className="text-cyan-400" aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={status === "loading"}
              value={formState.email}
              onChange={(e) => handleFieldChange("email", e.target.value)}
              onBlur={() => handleFieldBlur("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              placeholder="alex@company.com"
              className={`w-full min-h-11 px-3.5 py-2.5 rounded-lg bg-slate-900 border font-mono text-base sm:text-xs text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 disabled:opacity-50 ${
                errors.email ? "border-red-500/70" : "border-white/[0.12] focus:border-cyan-400"
              }`}
            />
            {touched.email && errors.email && (
              <p id="contact-email-error" className="text-xs text-red-400 font-mono">
                {errors.email}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-message" className="font-mono text-xs text-slate-300">
              Project / Opportunity Note <span className="text-cyan-400" aria-hidden="true">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={3}
              disabled={status === "loading"}
              value={formState.message}
              onChange={(e) => handleFieldChange("message", e.target.value)}
              onBlur={() => handleFieldBlur("message")}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              placeholder="Role details, scope, or collaboration inquiry..."
              className={`w-full px-3.5 py-2.5 rounded-lg bg-slate-900 border font-mono text-base sm:text-xs text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 resize-none disabled:opacity-50 ${
                errors.message ? "border-red-500/70" : "border-white/[0.12] focus:border-cyan-400"
              }`}
            />
            {touched.message && errors.message && (
              <p id="contact-message-error" className="text-xs text-red-400 font-mono">
                {errors.message}
              </p>
            )}
          </div>

          {/* Async Delivery Feedback Banner */}
          <div aria-live="polite">
            {feedbackMessage && (
              <div
                className={`p-3 rounded-lg border flex items-start gap-2.5 leading-relaxed text-xs font-mono ${
                  status === "success"
                    ? "bg-emerald-950/35 border-emerald-500/35 text-emerald-300"
                    : "bg-red-950/35 border-red-500/35 text-red-300"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 size={15} className="shrink-0 text-emerald-400 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle size={15} className="shrink-0 text-red-400 mt-0.5" aria-hidden="true" />
                )}
                <span>{feedbackMessage}</span>
              </div>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={status === "loading"}
            className="h-11 mt-1 font-mono text-xs shadow-[0_0_20px_rgba(6,182,212,0.18)]"
          >
            {status === "loading" ? (
              <>
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                <span>Dispatching via Resend...</span>
              </>
            ) : status === "success" ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>Message Dispatched</span>
              </>
            ) : (
              <>
                <span>Execute: send_message.sh</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
