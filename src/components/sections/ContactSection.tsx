"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Mail, Send } from "lucide-react";
import ParticleNetwork from "@/components/ui/ParticleNetwork";
import { Button } from "@/components/ui/Button";
import { SITE, SOCIALS } from "@/lib/constants";
import { fadeLeft, fadeRight, staggerContainer, VIEWPORT } from "@/lib/animations";

const FIELDS = [
  { name: "name", label: "Name", type: "text", required: true, half: true },
  { name: "company", label: "Company", type: "text", required: false, half: true },
  { name: "email", label: "Email", type: "email", required: true, half: true },
  { name: "phone", label: "Phone", type: "tel", required: false, half: true },
] as const;

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Placeholder submit — wire to your backend / form service.
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1100);
  };

  const inputClass =
    "w-full rounded-2xl border border-navy/10 bg-white/60 px-4 py-3 text-navy placeholder-navy-muted/60 outline-none transition-all duration-300 focus:border-accent/60 focus:bg-white/90 focus:shadow-[0_0_0_4px_rgba(169,216,255,0.5)] dark:border-white/10 dark:bg-white/[0.06] dark:text-sky-50 dark:placeholder-slate-500 dark:focus:bg-white/[0.1] dark:focus:shadow-[0_0_0_4px_rgba(34,211,238,0.25)]";

  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden bg-gradient-to-b from-white to-background dark:from-ink-800 dark:to-background section-padding"
    >
      {/* interactive particle network */}
      <div className="absolute inset-0">
        <ParticleNetwork className="h-full w-full" />
      </div>

      <div className="container relative grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        {/* Left — heading + socials */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
        >
          <motion.span
            variants={fadeLeft}
            className="text-sm font-semibold uppercase tracking-[0.2em] text-accent"
          >
            Contact
          </motion.span>
          <motion.h2
            variants={fadeLeft}
            className="mt-3 font-display text-4xl font-bold leading-tight text-navy dark:text-sky-50 sm:text-5xl"
          >
            Let&apos;s Build Something Amazing Together
          </motion.h2>
          <motion.p
            variants={fadeLeft}
            className="mt-5 max-w-md text-lg text-navy-muted dark:text-slate-400"
          >
            Tell us about your project and we&apos;ll get back to you within one
            business day. No bots — real engineers.
          </motion.p>

          <motion.a
            variants={fadeLeft}
            href={`mailto:${SITE.email}`}
            className="mt-7 inline-flex items-center gap-3 text-navy-light transition-colors hover:text-accent dark:text-sky-200"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/60 backdrop-blur dark:bg-white/[0.08]">
              <Mail size={18} />
            </span>
            {SITE.email}
          </motion.a>

          <motion.div variants={fadeLeft} className="mt-8 flex flex-wrap gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-navy/10 bg-white/50 px-4 py-2 text-sm font-medium text-navy-light backdrop-blur transition-all hover:scale-105 hover:bg-white/80 hover:text-accent dark:border-white/10 dark:bg-white/[0.06] dark:text-sky-200 dark:hover:bg-white/[0.1] dark:hover:text-accent"
              >
                {s.label}
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right — glass form */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="relative rounded-3xl border border-white/60 bg-white/30 p-6 shadow-glass-lg backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.06] sm:p-8"
        >
          {submitted ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 to-accent text-navy">
                <Check size={30} strokeWidth={3} />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-navy dark:text-sky-50">
                Message sent!
              </h3>
              <p className="mt-2 max-w-xs text-navy-muted dark:text-slate-400">
                Thanks for reaching out. We&apos;ll be in touch very soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {FIELDS.map((f) => (
                  <div key={f.name}>
                    <label
                      htmlFor={f.name}
                      className="mb-1.5 block text-sm font-medium text-navy-light dark:text-sky-200"
                    >
                      {f.label}
                      {f.required && <span className="text-accent"> *</span>}
                    </label>
                    <input
                      id={f.name}
                      name={f.name}
                      type={f.type}
                      required={f.required}
                      placeholder={f.label}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-navy-light dark:text-sky-200"
                >
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us about your project…"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <Button
                type="submit"
                size="lg"
                shimmer
                disabled={loading}
                className="w-full"
              >
                {loading ? "Sending…" : "Send Message"}
                {!loading && <Send size={18} />}
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
