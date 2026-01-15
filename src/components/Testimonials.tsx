import { JSX, useRef } from "react";

type Testimonial = {
  quote: string;
  name: string;
  title: string;
  initials: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "“AIleana completely changed how I shop online. The AI assistant understands exactly what I'm looking for and finds the best deals. Shopping with friends has never been easier!”",
    name: "Sarah Johnson",
    title: "Early Beta Tester",
    initials: "SJ",
  },
  {
    quote:
      "“As a small business owner, AIleana has helped me connect with customers in a more personal way while streamlining my sales process. The in-chat payments are revolutionary.”",
    name: "Michael Rodriguez",
    title: "Small Business Owner",
    initials: "MR",
  },
  {
    quote:
      "“The combination of messaging and commerce is brilliant. I can chat with friends about products and purchase them without leaving the app. The group shopping feature is a game-changer!”",
    name: "Emily Chen",
    title: "Tech Enthusiast",
    initials: "EC",
  },
];

export default function Testimonials(): JSX.Element {
  const containerRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="testimonials"
      className="testimonials-section"
      aria-labelledby="testimonials-heading"
      ref={containerRef}
    >
      <h2 id="testimonials-heading" className="section-title">
        What Early Users Say
      </h2>
      <p className="section-subtitle">
        Join thousands who are already experiencing the future of commerce
      </p>

      <div className="testimonials-container" role="list">
        {TESTIMONIALS.map((t, i) => (
          <article
            key={i}
            className="testimonial-card animate-on-scroll"
            role="listitem"
            aria-labelledby={`testimonial-${i}-name`}
          >
            <p className="testimonial-content">{t.quote}</p>

            <div className="testimonial-author" style={{ marginTop: 12 }}>
              <div
                className="author-avatar"
                aria-hidden="true"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {t.initials}
              </div>

              <div className="author-info" style={{ marginLeft: 12 }}>
                <h4 id={`testimonial-${i}-name`} style={{ margin: 0 }}>
                  {t.name}
                </h4>
                <p style={{ margin: 0 }}>{t.title}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
