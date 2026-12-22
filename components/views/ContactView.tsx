"use client";

import React, { useState } from "react";
import { Lock, Check } from "lucide-react";
import PageHead from "../PageHead";
import { playSoftTone } from "@/lib/sound";
import { ReflectionState, RESULT_STEP } from "@/lib/reflection";

interface ContactViewProps {
  reflection: ReflectionState;
}

export default function ContactView({ reflection }: ContactViewProps) {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);
  const [shareReflection, setShareReflection] = useState(false);
  const hasReflection = reflection.step === RESULT_STEP;
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    challenge: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          consent,
          reflection:
            hasReflection && shareReflection
              ? { answers: reflection.answers, note: reflection.note }
              : null,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error);
      }
      playSoftTone();
      setSubmitted(true);
    } catch (err) {
      setError(
        (err instanceof Error && err.message) || "Your message could not be sent."
      );
    } finally {
      setSending(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      company: "",
      phone: "",
      challenge: "",
    });
    setConsent(false);
    setShareReflection(false);
    setSubmitted(false);
  };

  return (
    <section id="view-contact" className="page-view active">
      <PageHead title="Let’s have a conversation" scene="bench">
        <p className="lead">
          An exploratory conversation about the challenges you are facing as your business grows. We can look at what may be happening beneath the surface and whether working together makes sense.
        </p>
      </PageHead>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-surface-card rounded-3xl sheet p-6 sm:p-12">
          {!submitted ? (
            <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    className="block text-sm font-semibold text-ink-900 mb-1.5"
                    htmlFor="name"
                  >
                    Your name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g., Alex Mehta"
                    className="w-full px-4 py-3 rounded-xl border border-surface-border focus:outline-none focus:ring-2 focus:ring-accent-500 text-base bg-surface-subtle"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-semibold text-ink-900 mb-1.5"
                    htmlFor="email"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="alex@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-surface-border focus:outline-none focus:ring-2 focus:ring-accent-500 text-base bg-surface-subtle"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    className="block text-sm font-semibold text-ink-900 mb-1.5"
                    htmlFor="company"
                  >
                    Company and team size (optional)
                  </label>
                  <input
                    type="text"
                    id="company"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    placeholder="e.g., NovaTech (25 team members)"
                    className="w-full px-4 py-3 rounded-xl border border-surface-border focus:outline-none focus:ring-2 focus:ring-accent-500 text-base bg-surface-subtle"
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-semibold text-ink-900 mb-1.5"
                    htmlFor="phone"
                  >
                    Phone / WhatsApp (optional)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+1 or +91..."
                    className="w-full px-4 py-3 rounded-xl border border-surface-border focus:outline-none focus:ring-2 focus:ring-accent-500 text-base bg-surface-subtle"
                  />
                </div>
              </div>

              <div>
                <label
                  className="block text-sm font-semibold text-ink-900 mb-1.5"
                  htmlFor="challenge"
                >
                  What would you like to talk about?
                </label>
                <textarea
                  id="challenge"
                  rows={4}
                  value={formData.challenge}
                  onChange={(e) =>
                    setFormData({ ...formData, challenge: e.target.value })
                  }
                  placeholder="For example, a decision that still comes back to you after you have delegated it"
                  className="w-full px-4 py-3 rounded-xl border border-surface-border focus:outline-none focus:ring-2 focus:ring-accent-500 text-base bg-surface-subtle"
                ></textarea>
              </div>

              <div className="p-5 bg-surface-subtle rounded-xl border border-surface-border text-sm text-ink-700 space-y-4">
                <p className="flex items-start gap-3 leading-relaxed">
                  <Lock className="w-4 h-4 text-brand-800 mt-0.5 flex-shrink-0" />
                  <span>
                    Your details are used only to reply to you and arrange a
                    conversation.
                  </span>
                </p>
                {hasReflection && (
                  <label className="flex items-start gap-3 cursor-pointer leading-relaxed">
                    <input
                      type="checkbox"
                      checked={shareReflection}
                      onChange={(e) => setShareReflection(e.target.checked)}
                      className="mt-1 w-4 h-4 flex-shrink-0 accent-brand-800"
                    />
                    <span>
                      Include my reflection answers with this message, so Sandeep
                      can read them before we talk. (Optional)
                    </span>
                  </label>
                )}
                <label className="flex items-start gap-3 cursor-pointer leading-relaxed">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 w-4 h-4 flex-shrink-0 accent-brand-800"
                  />
                  <span>
                    I agree to leadwithsandeep storing the information I share here
                    and using it to contact me about my enquiry. *
                  </span>
                </label>
              </div>

              {error && (
                <p
                  role="alert"
                  className="p-4 rounded-xl border border-red-300 bg-red-50 text-sm text-red-800"
                >
                  {error} You can also write to connect@leadwithsandeep.com.
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-brand-800 hover:bg-brand-900 disabled:opacity-60 text-white font-semibold py-4 rounded-full transition-colors"
              >
                {sending ? "Sending…" : "Request a conversation"}
              </button>
            </form>
          ) : (
            <div id="contact-success-state" className="text-center py-10 space-y-4">
              <div className="w-16 h-16 bg-brand-100 text-brand-900 rounded-full flex items-center justify-center mx-auto mb-2">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-serif font-semibold text-ink-900">
                Thank you for reaching out.
              </h3>
              <p className="text-sm text-ink-700 max-w-md mx-auto leading-relaxed">
                Your message has been received. Sandeep will reply to you by email.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-4 text-base font-semibold text-accent-600 underline"
              >
                Submit another note
              </button>
            </div>
          )}
        </div>

        {/* Informal Contact Alternative */}
        <div className="mt-12 text-center text-base text-ink-700 space-y-2">
          <p>
            Prefer direct email? Write to{" "}
            <strong className="text-ink-900 font-medium">
              connect@leadwithsandeep.com
            </strong>
          </p>
          <p>
            Connect on LinkedIn:{" "}
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-brand-800"
            >
              Sandeep on LinkedIn
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

