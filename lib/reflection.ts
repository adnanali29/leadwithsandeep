// Working Environment Reflection: questions, routing rule and result copy.
// The routing is a simple editorial rule, not a validated scoring model.
// Never show a score or number to the visitor.

export const OPTIONS = ["Frequently", "Sometimes", "Rarely"] as const;
export type Answer = (typeof OPTIONS)[number];

export const QUESTIONS = [
  "How often do decisions or routine matters get held up because your team is waiting for your approval or direction?",
  "How often do people in your team wait to be told what to do, rather than proactively identifying what needs attention?",
  "How often do problems or mistakes come to your attention later than they should have?",
  "How often do people hesitate to share a different opinion, challenge a decision or raise a concern openly?",
  "How often do you find yourself following up, checking or reminding people to ensure that work gets completed as expected?",
  "How often do issues between team members or departments come to you to resolve, rather than being worked out directly between them?",
  "How often does work need your intervention because people are reluctant to take responsibility when something goes wrong?",
];

export const OPTIONAL_QUESTION =
  "What is one recurring situation in your business that takes more of your time or energy than you believe it should?";

export interface ReflectionState {
  /** 0 = introduction, 1–7 = questions, 8 = optional reflection, 9 = result */
  step: number;
  answers: (Answer | null)[];
  note: string;
}

export const NOTE_STEP = QUESTIONS.length + 1;
export const RESULT_STEP = QUESTIONS.length + 2;

export const EMPTY_REFLECTION: ReflectionState = {
  step: 0,
  answers: QUESTIONS.map(() => null),
  note: "",
};

export type ResultKey = "A" | "B" | "C";

export function getResultKey(answers: (Answer | null)[]): ResultKey {
  const frequent = answers.filter((a) => a === "Frequently").length;
  if (frequent >= 4) return "A";
  if (frequent === 0) return "C";
  return "B";
}

export const RESULTS: Record<ResultKey, { title: string; body: string[] }> = {
  A: {
    title: "Several signs of friction are visible",
    body: [
      "Your responses suggest that a number of day-to-day activities in your business may be affected by delays, dependency, hesitation or lack of ownership.",
      "You may find yourself stepping in frequently to keep things moving. While this may help in the short term, it can become increasingly difficult to sustain as your business grows.",
      "It may be time to look beneath the surface. Some of these patterns can be signs of an environment where people don’t feel sufficiently confident, supported or trusted to take ownership.",
    ],
  },
  B: {
    title: "Some patterns may be holding your team back",
    body: [
      "Your responses suggest that things are working in some areas, but there are also situations where decisions, communication or ownership may not be happening as smoothly as they could.",
      "These patterns may seem manageable individually, but over time they can create friction and increase the founder’s involvement.",
      "It may be worth understanding what’s behind these patterns before they become bigger obstacles to growth.",
    ],
  },
  C: {
    title: "Fewer visible signs of friction",
    body: [
      "Your responses suggest that many aspects of work are moving without frequent intervention from you.",
      "That’s encouraging. However, fewer visible symptoms do not necessarily mean that the working environment is free from underlying issues.",
      "As your business grows, it is worth continuing to pay attention to how people communicate, collaborate, raise concerns and take responsibility.",
    ],
  },
};
