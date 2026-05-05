"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");

  useEffect(() => {
    gsap.to(cardRef.current, {
      opacity: 1, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: cardRef.current, start: "top 80%" },
    });
  }, []);

  return (
    <section id="cta" style={{ padding: "120px 48px", maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
      <div
        ref={cardRef}
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: 28,
          padding: "80px 60px",
          position: "relative",
          overflow: "hidden",
          opacity: 0,
        }}
      >
        {/* Glows */}
        <div style={{ position: "absolute", width: 400, height: 400, background: "radial-gradient(circle, rgba(108,99,255,0.2) 0%, transparent 70%)", left: -100, top: -100, pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 400, height: 400, background: "radial-gradient(circle, rgba(168,85,247,0.15) 0%, transparent 70%)", right: -100, bottom: -100, pointerEvents: "none" }} />

        <h2 style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20, position: "relative", zIndex: 1 }}>
          Ready to build<br />the{" "}
          <span style={{ background: "linear-gradient(135deg, #fff 0%, var(--accent) 50%, var(--accent2) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            future?
          </span>
        </h2>

        <p style={{ fontSize: 17, color: "var(--text2)", maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.65, position: "relative", zIndex: 1 }}>
          Join 50,000+ developers shipping products that matter. Free to start, scales with you.
        </p>

        <div style={{ display: "flex", gap: 12, maxWidth: 440, margin: "0 auto", position: "relative", zIndex: 1, flexWrap: "wrap", justifyContent: "center" }}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            style={{
              flex: 1,
              minWidth: 200,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid var(--border2)",
              color: "var(--text)",
              padding: "14px 18px",
              borderRadius: 10,
              fontFamily: "var(--font-space-grotesk)",
              fontSize: 14,
              outline: "none",
            }}
          />
          <button
            style={{
              background: "linear-gradient(135deg, var(--accent), var(--accent2))",
              color: "#fff",
              border: "none",
              padding: "14px 32px",
              borderRadius: 10,
              fontFamily: "var(--font-space-grotesk)",
              fontSize: 15,
              fontWeight: 600,
              cursor: "none",
              transition: "transform 0.2s, box-shadow 0.2s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 20px 60px rgba(108,99,255,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            Get Access
          </button>
        </div>
      </div>
    </section>
  );
}
