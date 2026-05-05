"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    text: "Switched from Vercel and cut our infra bill by 60%. The AI copilot is insanely good — it caught 3 critical bugs before we even pushed to staging.",
    name: "Arjun Kumar", role: "CTO @ FinStack", initials: "AK",
    avatarColor: "rgba(108,99,255,0.2)", avatarText: "var(--accent)",
  },
  {
    text: "NEXUS is the first platform where I didn't have to read documentation for 3 days. Deployed my first app in 8 minutes. Genuinely magical.",
    name: "Sara Rodriguez", role: "Solo Founder", initials: "SR",
    avatarColor: "rgba(168,85,247,0.2)", avatarText: "var(--accent2)",
  },
  {
    text: "We handle 40M daily requests with zero incidents in 14 months. The observability tooling alone is worth the price of admission.",
    name: "Tom Chen", role: "VP Eng @ Pulse", initials: "TC",
    avatarColor: "rgba(34,211,238,0.15)", avatarText: "var(--accent3)",
  },
];

export default function Testimonials() {
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.to(labelRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: labelRef.current, start: "top 85%" } });
    gsap.to(titleRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: titleRef.current, start: "top 85%" } });
    cardsRef.current.forEach((card, i) => {
      gsap.to(card, { opacity: 1, y: 0, duration: 0.6, delay: i * 0.12, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 88%" } });
    });
  }, []);

  return (
    <section
      id="testimonials"
      style={{ padding: "120px 48px", background: "var(--bg2)", borderTop: "1px solid var(--border)" }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div ref={labelRef} style={{ fontFamily: "var(--font-jetbrains-mono)", fontSize: 12, color: "var(--accent)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16, opacity: 0, transform: "translateY(20px)" }}>
          // testimonials
        </div>
        <h2 ref={titleRef} style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 60, maxWidth: 640, opacity: 0, transform: "translateY(30px)" }}>
          Loved by builders<br />worldwide.
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className="testi-card"
              ref={(el) => { if (el) cardsRef.current[i] = el; }}
              style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: 28, opacity: 0, transform: "translateY(40px)", transition: "border-color 0.3s" }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(108,99,255,0.25)"}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
            >
              <div style={{ color: "#f59e0b", fontSize: 13, marginBottom: 16, letterSpacing: 2 }}>★★★★★</div>
              <p style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.7, marginBottom: 20, fontStyle: "italic" }}>
                &ldquo;{t.text}&rdquo;
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: t.avatarColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: t.avatarText, flexShrink: 0 }}>
                  {t.initials}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text3)" }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
