// SocialProof.tsx
import { JSX } from "react";

export default function SocialProof(): JSX.Element {
  return (
    <section
      className="social-proof animate-on-scroll"
      style={{ maxWidth: "100%" }}
    >
      <p className="social-proof-title">
        Trusted by forward-thinking companies
      </p>

      <div className="social-proof-logos">
        {[
          "TechCorp",
          "InnovateLabs",
          "FutureRetail",
          "SmartCommerce",
          "AI Ventures",
        ].map((logo) => (
          <div key={logo} className="social-proof-logo">
            {logo}
          </div>
        ))}
      </div>
    </section>
  );
}
