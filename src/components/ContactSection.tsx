"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";
import { SpotlightCard } from "@/components/SpotlightCard";
import { SocialIcon } from "@/components/SocialIcon";
import { ContactGlobe } from "@/components/ContactGlobe";

type FormStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "fallback"; message: string; mailtoHref: string }
  | { type: "error"; message: string };

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Hi Ajayveer,\n\n${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email, and message.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    // Honest fallback when no Web3Forms access key is configured yet
    if (!WEB3FORMS_KEY) {
      setStatus({
        type: "fallback",
        message:
          "Direct form delivery isn't connected yet. Click below to open your message pre-filled in your email app (or copy my email directly).",
        mailtoHref: buildMailtoHref(),
      });
      return;
    }

    setStatus({ type: "submitting" });
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          subject: `Portfolio Inquiry from ${trimmedName}`,
          from_name: "Ajayveer Singh Portfolio",
        }),
      });

      const data = (await response.json()) as { success?: boolean; message?: string };
      if (response.ok && data.success) {
        setStatus({
          type: "success",
          message: "Thanks! Your message has been sent. I'll reply soon.",
        });
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus({
          type: "error",
          message:
            data.message ||
            "Could not send right now. Please email me directly instead.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending. Please copy my email or try again.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="GET IN TOUCH"
          title="Contact"
          subtitle="Open to full-stack, mobile, and AI opportunities, freelance collaborations, or a quick tech chat."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left column: Direct contact info + interactive 3D dotted globe */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <SpotlightCard className="p-5 sm:p-6">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#60a5fa]">
                    Email
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="break-all text-sm font-medium text-[#f8fafc] transition hover:text-[#93c5fd]"
                    >
                      {PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-live="polite"
                      className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-full border px-3 font-mono text-[11px] font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa] ${
                        copied
                          ? "border-[#34d399]/40 bg-[#34d399]/15 text-[#6ee7b7]"
                          : "border-white/15 bg-[#09101d] text-[#cbd5e1] hover:border-[#60a5fa]/55 hover:text-[#93c5fd]"
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#60a5fa]">
                    Location
                  </p>
                  <p className="mt-1.5 flex items-center gap-2 text-sm text-[#e2e8f0]">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#60a5fa]"
                      aria-hidden="true"
                    />
                    {PROFILE.location}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 border-t border-white/10 pt-4">
                  {PROFILE.socials.map((social) => {
                    const isExternal = social.href.startsWith("http");
                    return (
                      <a
                        key={social.id}
                        href={social.href}
                        {...(isExternal
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        aria-label={`${social.label} (${social.handle})`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#09101d] text-[#cbd5e1] transition hover:-translate-y-0.5 hover:border-[#60a5fa]/60 hover:text-[#60a5fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60a5fa]"
                      >
                        <SocialIcon id={social.id} className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>

            <div className="flex-1">
              <ContactGlobe />
            </div>
          </motion.div>

          {/* Right column: Accessible contact form card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ delay: 0.1, duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <SpotlightCard className="flex h-full flex-col p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#f8fafc] sm:text-2xl">
                    Send a Message
                  </h3>
                  <p className="mt-1 text-sm text-[#94a3b8]">
                    Tell me about a role, project, or idea — I read every note.
                  </p>
                </div>
                <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#60a5fa]/30 bg-[#60a5fa]/12 text-[#60a5fa] sm:flex">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 flex flex-1 flex-col gap-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#cbd5e1]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 min-h-[46px] w-full rounded-xl border border-white/15 bg-[#09101d] px-4 text-sm text-[#f8fafc] placeholder-[#7c8ea6] transition focus:border-[#60a5fa] focus:outline-none focus:ring-2 focus:ring-[#60a5fa]/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#cbd5e1]"
                    >
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 min-h-[46px] w-full rounded-xl border border-white/15 bg-[#09101d] px-4 text-sm text-[#f8fafc] placeholder-[#7c8ea6] transition focus:border-[#60a5fa] focus:outline-none focus:ring-2 focus:ring-[#60a5fa]/30"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#cbd5e1]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a quick overview of your project, role, or timeline..."
                    className="mt-2 w-full flex-1 resize-y rounded-xl border border-white/15 bg-[#09101d] p-4 text-sm leading-relaxed text-[#f8fafc] placeholder-[#7c8ea6] transition focus:border-[#60a5fa] focus:outline-none focus:ring-2 focus:ring-[#60a5fa]/30"
                  />
                </div>

                {/* Live status feedback */}
                {status.type === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-[#34d399]/35 bg-[#34d399]/10 p-3.5 text-sm text-[#a7f3d0]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#34d399]"
                      aria-hidden="true"
                    />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-[#f87171]/40 bg-[#f87171]/10 p-3.5 text-sm text-[#fecaca]"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#f87171]"
                      aria-hidden="true"
                    />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === "fallback" && (
                  <div
                    role="status"
                    className="flex flex-col gap-3 rounded-xl border border-[#60a5fa]/35 bg-[#60a5fa]/10 p-4 text-sm text-[#dbeafe] sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span>{status.message}</span>
                    <a
                      href={status.mailtoHref}
                      className="inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-full bg-[#60a5fa] px-4 text-xs font-semibold text-[#0b1220] transition hover:bg-[#93c5fd]"
                    >
                      Open Email App
                    </a>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status.type === "submitting"}
                    className="btn-shimmer inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#60a5fa] px-6 text-sm font-semibold text-[#0b1220] shadow-[0_0_28px_-8px_rgba(96,165,250,0.85)] transition hover:bg-[#93c5fd] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#93c5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1220] sm:w-auto"
                  >
                    <span>
                      {status.type === "submitting"
                        ? "Sending..."
                        : "Send Message"}
                    </span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
