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
  if (field === "name" && !trimmed) return "Please enter your name.";
  if (field === "email") {
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_PATTERN.test(trimmed)) return "Enter a valid email address (e.g. alex@company.com).";
  }
  if (field === "message" && !trimmed) return "Please include a short note or inquiry.";
  return undefined;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState<FormFields & { website: string }>({
    name: "",
    email: "",
    message: "",
    website: "",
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
    if (!formState[field].trim()) return;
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
        website: formState.website,
      });
      if (res.success) {
        setStatus("success");
        setFeedbackMessage(res.message);
        setFormState({ name: "", email: "", message: "", website: "" });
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
    <div className="flex flex-col gap-8">
      <SectionHeader
        title="Get in Touch"
        subtitle="Direct Channels"
        badge="Response < 24h"
      />

      <div className="rounded-xl border border-border bg-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 shadow-xs">
        {/* Left Column: Direct Channels */}
        <div className="flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <h3 className="font-bold text-foreground text-xl">
              Direct Reach &amp; Collaboration
            </h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-prose text-pretty">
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
                  <Mail size={15} className="text-brand" aria-hidden="true" />
                  <span>{SITE_CONFIG.email}</span>
                </span>
                {copied ? (
                  <Check size={14} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy size={14} className="text-muted-foreground" aria-hidden="true" />
                )}
              </Button>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground pt-1">
                <span className="flex items-center gap-1.5">
                  <MapPin size={13} aria-hidden="true" />
                  {SITE_CONFIG.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={13} aria-hidden="true" />
                  {SITE_CONFIG.timezone}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-border text-xs font-mono">
            <a
              href={SITE_CONFIG.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 rounded-lg bg-muted/50 border border-border text-foreground hover:border-brand/50 transition-colors"
            >
              <Github size={14} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={SITE_CONFIG.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 rounded-lg bg-muted/50 border border-border text-foreground hover:border-brand/50 transition-colors"
            >
              <Linkedin size={14} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={SITE_CONFIG.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-10 px-3.5 py-2 rounded-lg bg-muted/50 border border-border text-foreground hover:border-brand/50 transition-colors"
            >
              <Twitter size={14} aria-hidden="true" />
              <span>Twitter (X)</span>
            </a>
          </div>
        </div>

        {/* Right Column: Accessible Contact Form (Resend Server Action) */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          {/* Anti-spam honeypot field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formState.website}
              onChange={(e) => setFormState((prev) => ({ ...prev, website: e.target.value }))}
            />
          </div>
          {errorEntries.length > 0 && (
            <div
              ref={errorSummaryRef}
              tabIndex={-1}
              role="alert"
              aria-labelledby="contact-error-summary-title"
              className="p-3.5 rounded-lg bg-red-500/10 border border-destructive/40 text-destructive space-y-1.5 outline-none"
            >
              <h4 id="contact-error-summary-title" className="font-mono text-xs font-semibold">
                Please fix the following before sending:
              </h4>
              <ul className="list-disc pl-4 space-y-1 text-xs">
                {errorEntries.map(([field, msg]) => (
                  <li key={field}>
                    <a href={`#${fieldIds[field]}`} className="underline">
                      {msg}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-name" className="font-mono text-xs text-foreground font-medium">
              Name <span className="text-brand" aria-hidden="true">*</span>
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
              className={`w-full min-h-11 px-3.5 py-2.5 rounded-lg bg-background border text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 ${
                errors.name ? "border-destructive" : "border-input"
              }`}
            />
            {touched.name && errors.name && (
              <p id="contact-name-error" className="text-xs text-destructive font-mono">
                {errors.name}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-email" className="font-mono text-xs text-foreground font-medium">
              Email <span className="text-brand" aria-hidden="true">*</span>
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
              className={`w-full min-h-11 px-3.5 py-2.5 rounded-lg bg-background border text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 ${
                errors.email ? "border-destructive" : "border-input"
              }`}
            />
            {touched.email && errors.email && (
              <p id="contact-email-error" className="text-xs text-destructive font-mono">
                {errors.email}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-message" className="font-mono text-xs text-foreground font-medium">
              Project / Opportunity Note <span className="text-brand" aria-hidden="true">*</span>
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
              className={`w-full px-3.5 py-2.5 rounded-lg bg-background border text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none disabled:opacity-50 ${
                errors.message ? "border-destructive" : "border-input"
              }`}
            />
            {touched.message && errors.message && (
              <p id="contact-message-error" className="text-xs text-destructive font-mono">
                {errors.message}
              </p>
            )}
          </div>

          <div aria-live="polite">
            {feedbackMessage && (
              <div
                className={`p-3 rounded-lg border flex items-start gap-2.5 leading-relaxed text-xs font-mono ${
                  status === "success"
                    ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300"
                    : "bg-red-500/10 border-destructive/40 text-destructive"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle2 size={15} className="shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle size={15} className="shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{feedbackMessage}</span>
              </div>
            )}
          </div>

          <Button
            type="submit"
            size="lg"
            disabled={status === "loading"}
            className="h-11 mt-1 text-xs font-semibold"
          >
            {status === "loading" ? (
              <>
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                <span>Sending message...</span>
              </>
            ) : status === "success" ? (
              <>
                <Check size={14} aria-hidden="true" />
                <span>Message Dispatched</span>
              </>
            ) : (
              <>
                <span>Send Inquiry</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
