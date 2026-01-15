import { JSX, useRef } from "react";
import { FaChartLine, FaCreditCard, FaGift, FaRobot, FaShippingFast, FaUsers } from "react-icons/fa";

type UseCase = {
  title: string;
  description: string;
  icon: JSX.Element;
};

const USE_CASES: UseCase[] = [
  {
    title: "AI Shopping Assistant",
    description:
      "Get personalized product recommendations and find the best deals with our AI-powered shopping assistant.",
    icon: (
      <FaRobot />
    ),
  },
  {
    title: "Social Commerce",
    description:
      "Shop with friends, see what they're buying, and get recommendations based on your social circle.",
    icon: (
      <FaUsers />
    ),
  },
  {
    title: "Secure Payments",
    description:
      "Make payments seamlessly within the chat interface with our secure payment system.",
    icon: (
      <FaCreditCard />
    ),
  },
  {
    title: "Order Tracking",
    description:
      "Track your orders in real-time and get updates directly in your conversation with AIVA.",
    icon: (
      <FaShippingFast />
    ),
  },
  {
    title: "Price Comparison",
    description:
      "Compare prices across multiple retailers to ensure you're always getting the best deal.",
    icon: (
      <FaChartLine />
    ),
  },
  {
    title: "Gift Recommendations",
    description:
      "Never struggle to find the perfect gift again with AI-powered gift suggestions.",
    icon: (
      <FaGift />
    ),
  },
];

export default function UseCases(): JSX.Element {
  const containerRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="features"
      className="use-cases-section"
      aria-labelledby="usecases-heading"
      ref={containerRef}
    >
      <h2 id="usecases-heading" className="section-title">
        AIleana in Action
      </h2>
      <p className="section-subtitle">
        Discover how AIleana transforms everyday social interactions into income
        opportunities
      </p>

      <div className="use-cases-container" role="list">
        {USE_CASES.map((u, i) => (
          <div
            key={i}
            className={`use-case-card animate-on-scroll ${i % 2 === 0 ? "delay-1" : ""}`}
            role="listitem"
          >
            <div className="use-case-icon" aria-hidden>
              {/* icon inherits currentColor */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  height: "100%",
                }}
              >
                {u.icon}
              </div>
            </div>

            <h3 className="use-case-title">{u.title}</h3>
            <p className="use-case-description">{u.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
