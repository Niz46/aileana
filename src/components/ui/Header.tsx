// src/components/ui/Header.tsx
import { JSX, useState } from "react";
import Link from "next/link";

const NAV_ITEMS = [
  { id: "features", label: "Features" },
  { id: "how-it-works", label: "How It Works" },
  { id: "testimonials", label: "Testimonials" },
  { id: "faq", label: "FAQ" },
];

export default function Header(): JSX.Element {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const handleSignUp = () => {
    // Broadcast an app-level event for signup => waitlist scroll
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-waitlist"));
    }
  };

  return (
    <header className="header-container" role="banner">
      <nav className="navbar" aria-label="Main navigation">
        <Link href="/" className="logo-container" aria-label="AIleana home">
          <div className="logo-icon">AI</div>
          <div className="logo-text">AIleana</div>
        </Link>

        <div className="nav-links" role="menubar" aria-hidden={mobileOpen}>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              className={`nav-link ${active === item.id ? "active" : ""}`}
              href={`#${item.id}`}
              onClick={() => {
                setActive(item.id);
                setMobileOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="auth-buttons">
          <button
            className="login-btn"
            aria-label="Log in"
            onClick={() => {
              // placeholder modal open in the future
              window.alert("Login modal would open in production");
            }}
          >
            Login
          </button>

          <button
            className="signup-btn"
            aria-label="Sign up"
            onClick={handleSignUp}
          >
            Sign Up
          </button>
        </div>

        <button
          className="hamburger"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((s) => !s)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div
        className={`mobile-menu ${mobileOpen ? "active" : ""}`}
        role="dialog"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-nav-links" role="menu">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              className="mobile-nav-link"
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}

          <div className="mobile-auth-buttons">
            <button className="login-btn" onClick={() => setMobileOpen(false)}>
              Login
            </button>
            <button
              className="signup-btn"
              onClick={() => {
                setMobileOpen(false);
                handleSignUp();
              }}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
