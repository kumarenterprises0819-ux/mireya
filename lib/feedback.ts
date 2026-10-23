/**
 * Feedback form questions, one screen at a time (like Typeform).
 * Types: "scale" (0–10), "choice" (one answer), "yesno", "text", "contact" (name + email, optional).
 * `showIf` hides a question unless an earlier answer matches.
 */
export type Question = {
  id: string;
  type: "scale" | "choice" | "yesno" | "text" | "contact";
  title: string;
  hint?: string;
  required?: boolean;
  options?: string[];
  labels?: [string, string, string]; // scale: left / middle / right
  showIf?: { id: string; equals: string };
};

export const feedbackIntro = {
  title: "Tell us how we did",
  body: "Four quick questions. It takes under a minute and helps us make Mireya better.",
  start: "Start",
};

export const feedbackThanks = {
  title: "Thank you.",
  body: "We read every answer. If you asked for a reply, we’ll be in touch within a day.",
  cta: "Back to shopping",
  href: "/",
};

export const questions: Question[] = [
  {
    id: "rating",
    type: "scale",
    title: "Based on your visit today, how would you rate your experience overall?",
    hint: "On a scale from 0 to 10, where 0 = very bad and 10 = outstanding",
    required: true,
    labels: ["Very bad", "Fair", "Outstanding"],
  },
  {
    id: "reason",
    type: "choice",
    title: "Which of the following best describes the primary reason for your visit today?",
    hint: "Please choose one answer",
    required: true,
    options: [
      "Make a purchase",
      "Look what’s new",
      "Look for sales or deals",
      "Find my size",
      "Return or exchange an item",
      "Check the status of an order",
      "Find price information",
      "Contact support",
      "Just browsing",
      "Other",
    ],
  },
  { id: "done", type: "yesno", title: "Were you able to complete this today?", required: true },
  {
    id: "why",
    type: "text",
    title: "Please tell us what got in the way.",
    hint: "The more detail the better.",
    showIf: { id: "done", equals: "No" },
  },
  { id: "more", type: "text", title: "Anything else you’d like us to know?", hint: "Ideas, fit feedback, a style you wish we made…" },
  { id: "contact", type: "contact", title: "Want a reply? Leave your details.", hint: "Optional. We only use this to get back to you." },
];
