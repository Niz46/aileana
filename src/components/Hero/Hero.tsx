import Countdown from "./Countdown";
import MockupCarousel from "./MockupCarousel";
import WaitlistForm from "./WaitlistForm";
import { useWaitlist } from "../../hooks/useWaitlist";
import { JSX, useCallback, useRef } from "react";
import { FaRocket, FaUsers } from "react-icons/fa";
import { FaBolt, FaListCheck } from "react-icons/fa6";
import SocialSharing from "../SocialSharing";

export default function Hero(): JSX.Element {
  const { count } = useWaitlist(12847);
  const waitlistRef = useRef<HTMLDivElement | null>(null);

  const scrollToWaitlist = useCallback(() => {
    waitlistRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const deadline = new Date(
    // eslint-disable-next-line react-hooks/purity
    Date.now() + 45 * 24 * 60 * 60 * 1000
  ).toISOString();

  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-container container-max">
        {/* LEFT (content) */}
        <div className="hero-content">
          <div className="hero-badge" aria-hidden>
            <FaBolt /> The Future of Social Commerce
          </div>

          <h1 id="hero-heading" className="hero-title">
            Where Social Interaction Becomes Income
          </h1>

          <p className="hero-subtitle">
            AIleana is the first social network where every post, chat, and live
            session can generate income. Powered by AIVA AI, your social
            activity becomes your revenue stream.
          </p>

          <Countdown deadlineIso={deadline} />

          <div className="cta-buttons" style={{ marginTop: 24 }}>
            <button
              type="button"
              onClick={scrollToWaitlist}
              className="join-waitlist-btn"
            >
              <FaListCheck />
              Join Waitlist
            </button>

            <button
              type="button"
              onClick={scrollToWaitlist}
              className="early-access-btn"
            >
              <FaRocket />
              Get Early Access
            </button>
          </div>

          <div style={{ marginTop: 18 }}>
            <div className="waitlist-counter">
              <div className="counter-icon" aria-hidden>
                <FaUsers />
              </div>

              <div className="counter-content">
                <h3>Join the Waitlist</h3>
                <div className="counter-number">{count.toLocaleString()}</div>
                <div className="counter-text">people have already joined</div>
              </div>
            </div>
          </div>

          <div ref={waitlistRef} style={{ marginTop: 20 }}>
            <WaitlistForm />
          </div>

          <div aria-hidden>
            <SocialSharing />
          </div>
        </div>

        {/* RIGHT (visuals) */}
        <div aria-hidden>
          <MockupCarousel />
        </div>
      </div>
    </section>
  );
}
