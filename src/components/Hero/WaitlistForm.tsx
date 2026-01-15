import { JSX, useState } from "react";
import { useWaitlist } from "../../hooks/useWaitlist";

export default function WaitlistForm(): JSX.Element {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "error" | "success" | "loading";
    message?: string;
  }>({ type: "idle" });
  const { submit } = useWaitlist();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    // basic client-side validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: "error", message: "Please enter a valid email." });
      return;
    }

    setStatus({ type: "loading", message: "Submitting..." });

    try {
      const res = await submit(email);
      if (res.ok) {
        setStatus({
          type: "success",
          message: "Thanks — you’re on the waitlist!",
        });
        setEmail("");
      } else {
        setStatus({
          type: "error",
          message: res.error || "Submission failed — please try again.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: "Network error — please try again.",
      });
    }
  }

  return (
    <form
      className="waitlist-form"
      onSubmit={onSubmit}
      aria-labelledby="waitlist-form-heading"
    >
      <h3 id="waitlist-form-heading" style={{ fontSize: 16, marginBottom: 12 }}>
        Get early access
      </h3>

      <div className="form-group">
        <input
          type="email"
          className="email-input"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email address"
          required
          disabled={status.type === "loading"}
        />

        <button
          type="submit"
          className="submit-btn"
          disabled={status.type === "loading"}
          aria-disabled={status.type === "loading"}
        >
          {status.type === "loading" ? "Submitting…" : "Notify Me"}
        </button>
      </div>

      {status.type !== "idle" && (
        <div
          id="formMessage"
          role={status.type === "error" ? "alert" : "status"}
          aria-live="polite"
          style={{ marginTop: 12 }}
          className={
            status.type === "error"
              ? "bg-red-900/30 text-red-400 p-3 rounded-md"
              : "bg-green-900/20 text-green-400 p-3 rounded-md"
          }
        >
          {status.message}
        </div>
      )}

      <div className="form-note" style={{ marginTop: 12 }}>
        <span>
          Be the first to know when we launch. No spam, unsubscribe anytime.
        </span>
      </div>
    </form>
  );
}
