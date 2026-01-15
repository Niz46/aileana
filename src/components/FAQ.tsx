import { JSX, useRef, useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "When will AIleana be available?",
    answer:
      "We're planning to launch AIleana in Q2 2024. Join our waitlist to be the first to know when we're live and get early access to exclusive features!",
  },
  {
    question: "Is AIleana free to use?",
    answer:
      "Yes, the basic version of AIleana will be free for all users with essential messaging and shopping features. We'll offer premium subscriptions for advanced AI features, business tools, and enhanced analytics.",
  },
  {
    question: "How does the AI shopping assistant work?",
    answer:
      "Our AI assistant learns your preferences through your shopping behavior, conversations, and product interactions. It provides personalized recommendations, compares prices across retailers, tracks price drops, and helps you find perfect gifts for friends and family.",
  },
  {
    question: "Can I use AIleana for my business?",
    answer:
      "Absolutely! We're developing special tools for businesses to connect with customers, manage orders, process payments, and analyze sales directly through the platform. Business accounts will have additional features for inventory management and customer support.",
  },
  {
    question: "Is my data secure with AIleana?",
    answer:
      "Security is our top priority. We use end-to-end encryption for all messages and transactions, implement bank-level security for payments, and never share your personal data with third parties without your explicit consent.",
  },
];

export default function FAQ(): JSX.Element {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const containerRef = useRef<HTMLElement | null>(null);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };


  return (
    <section
      id="faq"
      className="faq-section"
      ref={containerRef}
      aria-labelledby="faq-heading"
    >
      <h2 id="faq-heading" className="section-title">
        Frequently Asked Questions
      </h2>

      <div className="faq-container" aria-live="polite">
        {FAQ_ITEMS.map((it, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className={`faq-item ${isOpen ? "active" : ""}`}
            >
              <button
                id={`faq-question-${idx}`}
                className="faq-question"
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${idx}`}
                onClick={() => toggle(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle(idx);
                  }
                }}
                type="button"
              >
                <span
                  style={{ display: "flex", alignItems: "center", gap: 12 }}
                >
                  {it.question}
                </span>
              </button>

              <div
                id={`faq-answer-${idx}`}
                className="faq-answer"
                role="region"
                aria-labelledby={`faq-question-${idx}`}
                aria-hidden={!isOpen}
              >
                <p style={{ margin: 0 }}>{it.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
