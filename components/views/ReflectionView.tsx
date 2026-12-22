"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Clock, Lock } from "lucide-react";
import { PageId } from "../Navbar";
import PageHead from "../PageHead";
import { ClockSpot } from "../Spots";
import {
  Answer,
  EMPTY_REFLECTION,
  NOTE_STEP,
  OPTIONAL_QUESTION,
  OPTIONS,
  QUESTIONS,
  ReflectionState,
  RESULT_STEP,
  RESULTS,
  getResultKey,
} from "@/lib/reflection";

interface ReflectionViewProps {
  onNavigate: (page: PageId) => void;
  reflection: ReflectionState;
  setReflection: React.Dispatch<React.SetStateAction<ReflectionState>>;
}

const primaryButton =
  "inline-flex items-center justify-center gap-2 bg-brand-800 hover:bg-brand-900 text-white font-semibold px-8 py-3.5 rounded-full transition-colors";
const quietButton =
  "inline-flex items-center gap-2 py-3 text-sm font-semibold text-ink-700 hover:text-brand-800 transition-colors";

export default function ReflectionView({
  onNavigate,
  reflection,
  setReflection,
}: ReflectionViewProps) {
  const { step, answers, note } = reflection;
  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(step);

  // Move focus to the new question so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (previousStep.current === step) return;
    previousStep.current = step;
    headingRef.current?.focus({ preventScroll: true });
    cardRef.current?.scrollIntoView({ block: "start" });
  }, [step]);

  const goTo = (next: number) => setReflection((r) => ({ ...r, step: next }));

  const choose = (answer: Answer) =>
    setReflection((r) => ({
      ...r,
      answers: r.answers.map((a, i) => (i === step - 1 ? answer : a)),
      step: step + 1,
    }));

  const isQuestion = step >= 1 && step <= QUESTIONS.length;
  const result = step === RESULT_STEP ? RESULTS[getResultKey(answers)] : null;

  return (
    <section id="view-reflection">
      <PageHead
        scene="lake"
        kicker="Founder Leadership Reflection"
        title="Your business may be growing, but are the ways of working growing with it?"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div
          ref={cardRef}
          className="scroll-mt-24 bg-surface-card rounded-3xl sheet p-6 sm:p-12"
        >
          {step === 0 && (
            <div>
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="text-2xl font-serif font-semibold text-ink-900 focus:outline-none"
              >
                Working Environment Reflection
              </h2>
              <p className="text-ink-500 mt-1">A short check-in for founders</p>
              <div className="mt-6 space-y-4 text-ink-700 leading-relaxed">
                <p>
                  Sometimes, the challenges we see in a business are not just
                  about processes, skills or people. They can also be signs of
                  an environment where people don’t feel enough trust, clarity
                  or confidence to take ownership.
                </p>
                <p>
                  As a founder, you may not always see these patterns clearly
                  because you are closely involved in making things work. Take a
                  few minutes to reflect on what you observe in your business.
                </p>
                <p>
                  There are no right or wrong answers. This is simply an
                  opportunity to notice where things may need attention.
                </p>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-ink-700 bg-surface-subtle rounded-xl border border-surface-border p-5">
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 mt-0.5 shrink-0 text-accent-600" />
                  <span>
                    About 3 minutes: seven questions and one optional
                    reflection.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Lock className="w-4 h-4 mt-0.5 shrink-0 text-accent-600" />
                  <span>
                    Your responses stay on this page while it is open. They are
                    not sent or saved unless you choose to share them with
                    Sandeep afterwards.
                  </span>
                </li>
              </ul>

              <button
                type="button"
                onClick={() => goTo(1)}
                className={`${primaryButton} mt-8 w-full sm:w-auto`}
              >
                Start the reflection
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {isQuestion && (
            <div>
              <Progress step={step} />
              <div key={step} className="step-in">
                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="text-xl sm:text-2xl font-serif font-semibold text-ink-900 leading-snug focus:outline-none sm:min-h-[6rem]"
                >
                  {QUESTIONS[step - 1]}
                </h2>
                <p className="text-sm text-ink-500 mt-3">
                  Choose the response that best reflects what usually happens in
                  your business.
                </p>
                <div className="mt-6 space-y-3">
                  {OPTIONS.map((option) => {
                    const selected = answers[step - 1] === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => choose(option)}
                        className={`block w-full text-left px-6 py-5 rounded-2xl border-2 text-lg font-semibold text-ink-900 transition-colors ${
                          selected
                            ? "border-brand-800 bg-brand-100"
                            : "border-brand-200 hover:border-brand-800 hover:bg-surface-subtle"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goTo(step - 1)}
                  className={quietButton}
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                {answers[step - 1] && (
                  <button
                    type="button"
                    onClick={() => goTo(step + 1)}
                    className={quietButton}
                  >
                    Next <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}

          {step === NOTE_STEP && (
            <div className="step-in">
              <p className="text-sm font-semibold text-ink-500">
                Optional reflection
              </p>
              <h2
                ref={headingRef}
                tabIndex={-1}
                id="note-heading"
                className="mt-2 text-xl sm:text-2xl font-serif font-semibold text-ink-900 leading-snug focus:outline-none"
              >
                {OPTIONAL_QUESTION}
              </h2>
              <textarea
                aria-labelledby="note-heading"
                rows={5}
                maxLength={2000}
                value={note}
                onChange={(e) =>
                  setReflection((r) => ({ ...r, note: e.target.value }))
                }
                className="mt-6 w-full px-4 py-3 rounded-xl border border-surface-border bg-surface-subtle text-base text-ink-900 focus:outline-none focus:ring-2 focus:ring-accent-500"
              />
              <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => goTo(step - 1)}
                  className={quietButton}
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={() => goTo(RESULT_STEP)}
                  className={primaryButton}
                >
                  {note.trim()
                    ? "See my reflection"
                    : "Skip and see my reflection"}
                </button>
              </div>
            </div>
          )}

          {result && (
            <div className="step-in">
              <p className="text-sm font-semibold text-ink-500">
                Your reflection
              </p>
              <h2
                ref={headingRef}
                tabIndex={-1}
                className="mt-2 text-2xl sm:text-3xl font-serif font-semibold text-ink-900 focus:outline-none"
              >
                {result.title}
              </h2>
              <div className="mt-5 space-y-4 text-ink-700 leading-relaxed">
                {result.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <div className="mt-8 rounded-2xl bg-[#f8e2b9] p-6 sm:p-8">
                <h3 className="text-xl font-serif font-semibold text-ink-900">
                  There may be more to the picture than processes and people.
                </h3>
                <div className="mt-4 space-y-4 text-ink-700 leading-relaxed">
                  <p>
                    The way people communicate, make decisions, work through
                    challenges and take responsibility is shaped by the
                    environment in which they work. Trust can be one important
                    part of that environment, but the underlying reasons for
                    these patterns are not always immediately obvious.
                  </p>
                  <p>
                    If you would like to explore what may be happening beneath
                    the surface in your business, let’s have a conversation.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate("contact")}
                  className={`${primaryButton} mt-6 w-full sm:w-auto`}
                >
                  Let’s explore this together
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6">
                <button
                  type="button"
                  onClick={() => goTo(1)}
                  className={quietButton}
                >
                  <ArrowLeft className="w-4 h-4" /> Review my answers
                </button>
                <button
                  type="button"
                  onClick={() => setReflection(EMPTY_REFLECTION)}
                  className={quietButton}
                >
                  Clear and start again
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="mt-6 text-sm text-ink-500 leading-relaxed">
          This reflection is directional only. It is not a psychometric
          assessment, and it reflects what you observe as a founder rather than
          what your team thinks or feels.
        </p>

        {(step === 0 || step === RESULT_STEP) && <CostEstimate />}
      </div>
    </section>
  );
}

function Progress({ step }: { step: number }) {
  return (
    <div className="mb-8">
      <p className="text-sm font-medium text-ink-500">
        Question {step} of {QUESTIONS.length}
      </p>
      <div
        className="mt-2 h-2 rounded-full bg-surface-subtle"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-full bg-accent-500 transition-[width] duration-300"
          style={{ width: `${(step / QUESTIONS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

const WORKING_WEEKS = 48;

const COST_FIELDS = [
  {
    key: "founderHours",
    label:
      "Hours a week you spend checking, chasing, correcting or resolving issues",
  },
  { key: "founderRate", label: "What an hour of your time is worth" },
  {
    key: "teamHours",
    label:
      "Hours a week your team, in total, spends waiting for approval or direction",
  },
  { key: "teamRate", label: "Average cost of an hour of your team’s time" },
] as const;

type CostKey = (typeof COST_FIELDS)[number]["key"];

function CostEstimate() {
  const [values, setValues] = useState<Record<CostKey, string>>({
    founderHours: "",
    founderRate: "",
    teamHours: "",
    teamRate: "",
  });
  const n = (key: CostKey) => Math.max(0, parseFloat(values[key]) || 0);
  const annual =
    (n("founderHours") * n("founderRate") + n("teamHours") * n("teamRate")) *
    WORKING_WEEKS;

  return (
    <div className="mt-14 pt-12 border-t border-surface-border">
      <ClockSpot />
      <h2 className="text-2xl font-serif font-semibold text-ink-900">
        What might the current way of working be costing?
      </h2>
      <p className="mt-3 text-ink-700 leading-relaxed">
        If it would help to put a rough figure on it, use your own estimates
        here. This is optional and separate from the reflection. Use whichever
        currency you work in.
      </p>
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {COST_FIELDS.map(({ key, label }) => (
          <div key={key} className="flex flex-col justify-between gap-2">
            <label htmlFor={key} className="text-sm font-medium text-ink-900">
              {label}
            </label>
            <input
              id={key}
              type="number"
              inputMode="decimal"
              min={0}
              value={values[key]}
              onChange={(e) => setValues({ ...values, [key]: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-surface-border bg-surface-card text-base focus:outline-none focus:ring-2 focus:ring-accent-500"
            />
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-xl bg-surface-subtle border border-surface-border p-6">
        <p className="text-sm text-ink-700">Your estimate over a year</p>
        <p
          className="mt-1 text-3xl font-serif font-semibold text-ink-900 break-words"
          aria-live="polite"
        >
          {annual > 0
            ? Math.round(annual).toLocaleString()
            : "Add your estimates above"}
        </p>
        <p className="mt-3 text-sm text-ink-500 leading-relaxed">
          Hours multiplied by hourly value, over {WORKING_WEEKS} working weeks.
          It is a starting point for a conversation, not a guaranteed loss, and
          these costs may have several causes beyond leadership behaviour.
        </p>
      </div>
    </div>
  );
}
