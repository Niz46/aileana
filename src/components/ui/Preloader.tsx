import { useEffect, useState } from "react";

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onLoad = () => setTimeout(() => setVisible(false), 1200);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  if (!visible) return null;

  return (
    <div
      id="preloader"
      className="preloader"
      role="status"
      aria-label="Loading"
    >
      <div className="preloader-content">
        <div className="loader-logo" aria-hidden>
          <span
            style={{
              width: 40,
              height: 40,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 8,
              background: "var(--gradient-primary)",
              color: "#fff",
              fontWeight: 700,
            }}
          >
            AI
          </span>
          <span>AIleana</span>
        </div>

        <div className="loader-circle" aria-hidden />

        <div className="loader-text">Loading the future of social commerce</div>
      </div>
    </div>
  );
}
