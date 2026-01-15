import { JSX, useEffect, useRef } from "react";
import { useCarousel } from "../../hooks/useCarousel";

// Reordered to match the Screenshot: Center (Chat) -> Right (Sales) -> Left (Dashboard)
const SLIDES = [
  { id: "chat", label: "Chat Commerce" },
  { id: "sales", label: "Live Sales" },
  { id: "dashboard", label: "Social Income" },
];

export default function MockupCarousel(): JSX.Element {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const { index, next, prev, go } = useCarousel(
    SLIDES.length,
    5000,
    prefersReduced
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);

  // Swipe handling
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
      touchEndX.current = null;
    };

    const onTouchMove = (e: TouchEvent) => {
      touchEndX.current = e.touches[0].clientX;
    };

    const onTouchEnd = () => {
      if (touchStartX.current === null || touchEndX.current === null) return;
      const delta = touchStartX.current - touchEndX.current;
      const threshold = 50; // Increased slightly to prevent accidental swipes
      if (delta > threshold) next();
      else if (delta < -threshold) prev();

      // Reset
      touchStartX.current = null;
      touchEndX.current = null;
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: true });
    el.addEventListener("touchend", onTouchEnd);

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [next, prev]);

  // Calculate positions for 3D effect
  const n = SLIDES.length;
  // In a 3-slide carousel:
  // If index is 0: prev is 2 (Left), next is 1 (Right)
  const prevIndex = (index - 1 + n) % n;

  return (
    <div
      className="mobile-mockups-carousel animate-on-scroll"
      ref={containerRef}
      aria-roledescription="carousel"
      aria-label="App mockup previews"
    >
      <div
        className="carousel-container"
        role="region"
        aria-label="Mockup slides"
      >
        {SLIDES.map((s, i) => {
          // Determine position class based on index
          let posClass = "active";
          if (i !== index) {
            posClass = i === prevIndex ? "left" : "right";
          }

          return (
            <div
              key={s.id}
              id={s.id}
              className={`mockup-card ${posClass}`}
              aria-hidden={i !== index}
            >
              <div className="mockup-phone" role="img" aria-label={s.label}>
                <div className="mockup-notch" aria-hidden />
                <div className="mockup-screen">
                  {/* ==============================================
                      SLIDE 1: CHAT COMMERCE (Center in Screenshot) 
                     ============================================== */}
                  {s.id === "chat" && (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        height: "100%",
                        padding: 16,
                      }}
                    >
                      {/* Chat Header */}
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          paddingBottom: 16,
                          borderBottom: "1px solid rgba(255,255,255,0.08)",
                          marginBottom: 16,
                        }}
                      >
                        <div
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            background:
                              "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                            fontWeight: "bold",
                            fontSize: 14,
                          }}
                        >
                          AI
                        </div>
                        <div>
                          <div
                            style={{
                              color: "white",
                              fontWeight: 600,
                              fontSize: 14,
                            }}
                          >
                            AIVA Assistant
                          </div>
                          <div
                            style={{
                              color: "#4ade80",
                              fontSize: 11,
                              display: "flex",
                              alignItems: "center",
                              gap: 4,
                            }}
                          >
                            <span
                              style={{
                                width: 6,
                                height: 6,
                                borderRadius: "50%",
                                background: "#4ade80",
                              }}
                            ></span>
                            Online
                          </div>
                        </div>
                      </div>

                      {/* Chat Body */}
                      <div
                        style={{
                          flex: 1,
                          display: "flex",
                          flexDirection: "column",
                          gap: 16,
                        }}
                      >
                        {/* Bot Message */}
                        <div
                          style={{ alignSelf: "flex-start", maxWidth: "85%" }}
                        >
                          <div
                            style={{
                              background: "rgba(255,255,255,0.1)",
                              padding: "12px 16px",
                              borderRadius: "16px 16px 16px 4px",
                              color: "rgba(255,255,255,0.9)",
                              fontSize: 13,
                              lineHeight: 1.4,
                            }}
                          >
                            Found amazing wireless headphones! 40% off today 🎧
                          </div>
                        </div>

                        {/* User Message */}
                        <div style={{ alignSelf: "flex-end", maxWidth: "85%" }}>
                          <div
                            style={{
                              background: "#4f46e5", // Indigo/Blue from screenshot
                              padding: "12px 16px",
                              borderRadius: "16px 16px 4px 16px",
                              color: "white",
                              fontSize: 13,
                              lineHeight: 1.4,
                            }}
                          >
                            Perfect for gym! Can we split cost?
                          </div>
                        </div>

                        {/* System Message (Split Payment) */}
                        <div style={{ alignSelf: "flex-start", width: "100%" }}>
                          <div
                            style={{
                              background: "rgba(255,255,255,0.05)",
                              border: "1px solid rgba(255,255,255,0.1)",
                              padding: 16,
                              borderRadius: 16,
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                marginBottom: 12,
                              }}
                            >
                              <span style={{ fontSize: 16 }}>✅</span>
                              <span
                                style={{
                                  color: "white",
                                  fontSize: 13,
                                  fontWeight: 500,
                                }}
                              >
                                Payment split created:
                              </span>
                            </div>

                            <div
                              style={{
                                background: "rgba(0,0,0,0.2)",
                                borderRadius: 12,
                                padding: 12,
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  marginBottom: 6,
                                  fontSize: 13,
                                }}
                              >
                                <span
                                  style={{ color: "rgba(255,255,255,0.6)" }}
                                >
                                  Total Amount
                                </span>
                                <span
                                  style={{ color: "white", fontWeight: 700 }}
                                >
                                  $149.00
                                </span>
                              </div>
                              <div
                                style={{
                                  width: "100%",
                                  height: 1,
                                  background: "rgba(255,255,255,0.1)",
                                  margin: "8px 0",
                                }}
                              ></div>
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                }}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: -4,
                                  }}
                                >
                                  <div
                                    style={{
                                      width: 20,
                                      height: 20,
                                      borderRadius: "50%",
                                      background: "#ddd",
                                      border: "2px solid #1a1a1a",
                                    }}
                                  ></div>
                                  <div
                                    style={{
                                      width: 20,
                                      height: 20,
                                      borderRadius: "50%",
                                      background: "#999",
                                      border: "2px solid #1a1a1a",
                                      marginLeft: -8,
                                    }}
                                  ></div>
                                  <div
                                    style={{
                                      width: 20,
                                      height: 20,
                                      borderRadius: "50%",
                                      background: "#666",
                                      border: "2px solid #1a1a1a",
                                      marginLeft: -8,
                                    }}
                                  ></div>
                                </div>
                                <span
                                  style={{
                                    color: "#818cf8",
                                    fontWeight: 600,
                                    fontSize: 13,
                                  }}
                                >
                                  $49.67 each
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Chat Input */}
                      <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
                        <div
                          style={{
                            flex: 1,
                            height: 42,
                            background: "rgba(255,255,255,0.05)",
                            borderRadius: 21,
                            border: "1px solid rgba(255,255,255,0.1)",
                            display: "flex",
                            alignItems: "center",
                            padding: "0 16px",
                            color: "rgba(255,255,255,0.4)",
                            fontSize: 13,
                          }}
                        >
                          Type a message...
                        </div>
                        <div
                          style={{
                            width: 42,
                            height: 42,
                            borderRadius: "50%",
                            background: "#4f46e5",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "white",
                          }}
                        >
                          ➤
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ==============================================
                      SLIDE 2: LIVE SALES (Right in Screenshot) 
                     ============================================== */}
                  {s.id === "sales" && (
                    <div
                      style={{
                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        padding: 16,
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      {/* Live Badge */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: 20,
                        }}
                      >
                        <div
                          style={{
                            background: "rgba(0,0,0,0.4)",
                            backdropFilter: "blur(4px)",
                            padding: "6px 12px",
                            borderRadius: 20,
                            display: "flex",
                            gap: 6,
                            alignItems: "center",
                          }}
                        >
                          <div
                            style={{
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              background: "#ef4444",
                            }}
                          ></div>
                          <span
                            style={{
                              color: "white",
                              fontSize: 11,
                              fontWeight: 700,
                            }}
                          >
                            LIVE
                          </span>
                        </div>
                        <div
                          style={{
                            background: "rgba(0,0,0,0.4)",
                            padding: "6px 12px",
                            borderRadius: 20,
                            color: "white",
                            fontSize: 11,
                            fontWeight: 600,
                          }}
                        >
                          🔥 2.4K
                        </div>
                      </div>

                      {/* Product Image Placeholder */}
                      <div
                        style={{
                          flex: 1,
                          background:
                            "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)",
                          borderRadius: 24,
                          marginBottom: 20,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          position: "relative",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 64,
                            filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.5))",
                          }}
                        >
                          🎧
                        </span>

                        {/* Floating Bubble */}
                        <div
                          style={{
                            position: "absolute",
                            bottom: 20,
                            left: 16,
                            right: 16,
                            background: "rgba(255,255,255,0.1)",
                            backdropFilter: "blur(10px)",
                            padding: 12,
                            borderRadius: 16,
                            border: "1px solid rgba(255,255,255,0.1)",
                          }}
                        >
                          <div
                            style={{
                              color: "white",
                              fontWeight: 700,
                              fontSize: 16,
                              marginBottom: 4,
                            }}
                          >
                            Wireless Earbuds
                          </div>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <div
                              style={{
                                color: "rgba(255,255,255,0.7)",
                                fontSize: 12,
                              }}
                            >
                              Limited Time Deal
                            </div>
                            <div
                              style={{
                                color: "#4ade80",
                                fontWeight: 700,
                                fontSize: 18,
                              }}
                            >
                              $129
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* CTA */}
                      <button
                        style={{
                          width: "100%",
                          padding: "14px",
                          borderRadius: 16,
                          border: "none",
                          background: "white",
                          color: "#4f46e5",
                          fontWeight: 700,
                          fontSize: 14,
                          cursor: "pointer",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                        }}
                      >
                        Buy Now
                      </button>
                    </div>
                  )}

                  {/* ==============================================
                      SLIDE 3: DASHBOARD (Left in Screenshot) 
                     ============================================== */}
                  {s.id === "dashboard" && (
                    <div
                      style={{
                        padding: 20,
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <div
                        style={{
                          color: "rgba(255,255,255,0.6)",
                          fontSize: 12,
                          textTransform: "uppercase",
                          letterSpacing: 1,
                          marginBottom: 8,
                        }}
                      >
                        Total Revenue
                      </div>
                      <div
                        style={{
                          color: "white",
                          fontSize: 32,
                          fontWeight: 700,
                          marginBottom: 24,
                        }}
                      >
                        $12,847
                      </div>

                      {/* Graph Placeholder */}
                      <div
                        style={{
                          height: 100,
                          display: "flex",
                          alignItems: "flex-end",
                          gap: 8,
                          marginBottom: 32,
                        }}
                      >
                        {[40, 65, 45, 80, 55, 90, 70].map((h, idx) => (
                          <div
                            key={idx}
                            style={{
                              flex: 1,
                              height: `${h}%`,
                              background:
                                idx === 5 ? "#4f46e5" : "rgba(255,255,255,0.1)",
                              borderRadius: 4,
                            }}
                          />
                        ))}
                      </div>

                      {/* Recent Activity List */}
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            color: "white",
                            fontWeight: 600,
                            fontSize: 14,
                            marginBottom: 16,
                          }}
                        >
                          Recent Sales
                        </div>
                        {[1, 2, 3].map((item) => (
                          <div
                            key={item}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              marginBottom: 16,
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                              }}
                            >
                              <div
                                style={{
                                  width: 36,
                                  height: 36,
                                  borderRadius: 10,
                                  background: "rgba(255,255,255,0.05)",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                🛍️
                              </div>
                              <div>
                                <div
                                  style={{
                                    color: "white",
                                    fontSize: 13,
                                    fontWeight: 500,
                                  }}
                                >
                                  New Order #{2040 + item}
                                </div>
                                <div
                                  style={{
                                    color: "rgba(255,255,255,0.4)",
                                    fontSize: 11,
                                  }}
                                >
                                  2 mins ago
                                </div>
                              </div>
                            </div>
                            <div
                              style={{
                                color: "#4ade80",
                                fontSize: 13,
                                fontWeight: 600,
                              }}
                            >
                              +$49.00
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div
        className="carousel-controls"
        role="group"
        aria-label="Carousel controls"
      >
        <button
          className="carousel-prev"
          onClick={prev}
          aria-label="Previous mockup"
          type="button"
        >
          ‹
        </button>

        <div className="carousel-dots" role="tablist" aria-label="Select slide">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              className={`carousel-dot ${i === index ? "active" : ""}`}
              aria-pressed={i === index}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => go(i)}
              type="button"
            />
          ))}
        </div>

        <button
          className="carousel-next"
          onClick={next}
          aria-label="Next mockup"
          type="button"
        >
          ›
        </button>
      </div>
    </div>
  );
}
