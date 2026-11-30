export interface FaqItem {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Can I customize colors, fonts, and layouts?",
    answer:
      "Yes. The invitation editor includes color palettes, typography controls, background textures, section layouts, and decorative elements — all with live preview.",
  },
  {
    question: "Do you support Indian wedding functions?",
    answer:
      "Absolutely. Add events such as Roka, Haldi, Mehendi, Sangeet, Anand Karaj, Nikah, and custom functions with venues, maps, and dress codes.",
  },
  {
    question: "How does assisted custom design work?",
    answer:
      "Share your vision, date, budget, and references. Our design team prepares a personalized invitation; pricing is quoted based on scope.",
  },
  {
    question: "Can guests RSVP online?",
    answer:
      "Each published invitation includes RSVP fields you control — attendance, meal preferences, event selection, and custom questions.",
  },
  {
    question: "Is my invitation available in Hindi or other languages?",
    answer:
      "We support English, Hindi, Marathi, Gujarati, and Punjabi at launch, with architecture ready for additional scripts and bilingual switchers.",
  },
];