"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: "⚡", name: "Lightning Deploy", desc: "Deploy globally in milliseconds. Our edge network spans 300+ cities worldwide with automatic failover and zero-downtime deployments." },
  { icon: "🧠", name: "AI Copilot", desc: "Built-in AI that understands your codebase. Auto-fixes bugs, optimizes performance, and writes tests while you sleep." },
  { icon: "🔒", name: "Zero-Trust Security", desc: "Military-grade encryption at rest and in transit. SOC 2 Type II certified with automatic threat detection and incident response." },
  { icon: "📊", name: "Real-Time Analytics", desc: "Deep insights into every request. Query billions of events with sub-second response times using our proprietary time-series engine." },
  { icon: "🔗", name: "Universal API", desc: "Connect anything with 500+ integrations. REST, GraphQL, webhooks, and gRPC — with type-safe SDKs for every language." },
  { icon: "♾️", name: "Infinite Scale", desc: "Auto-scales from 0 to millions of concurrent users. Pay for what you use, never overprovision or hit limits again." },
];

export default function Features() {
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.to(labelRef.current, {
      opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
      scrollTrigger: { trigger: labelRef.current, start: "top 85%" },
    });
    gsap.to(titleRef.current, {
      opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
      scrollTrigger: { trigger: titleRef.current, start: "top 85%" },
    });
    cardsRef.current.forEach((card, i) => {
      gsap.to(card, {
        opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
        delay: i * 0.08,
        scrollTrigger: { trigger: card, start: "top 88%" },
      });
    });
  }, []);

  return (
    <section id="features" style={{ padding: "120px 48px", maxWidth: 1200, margin: "0 auto" }}>
      <div
        ref={labelRef}
        style={{
          fontFamily: "var(--font-jetbrains-mono)",
          fontSize: 12,
          color: "var(--accent)",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          marginBottom: 16,
          opacity: 0,
          transform: "translateY(20px)",
        }}
      >
        // features
      </div>

      <h2
        ref={titleRef}
        style={{
          fontFamily: "var(--font-syne)",
          fontSize: "clamp(32px, 4vw, 52px)",
          fontWeight: 800,
          lineHeight: 1.1,
          letterSpacing: "-0.02em",
          marginBottom: 60,
          maxWidth: 640,
          opacity: 0,
          transform: "translateY(30px)",
        }}
      >
        Everything you need.<br />Nothing you don&apos;t.
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 1,
          background: "var(--border)",
          border: "1px solid var(--border)",
          borderRadius: 20,
          overflow: "hidden",
        }}
      >
        {features.map((f, i) => (
          <div
            key={f.name}
            className="feature-card"
            ref={(el) => { if (el) cardsRef.current[i] = el; }}
            style={{
              background: "var(--bg)",
              padding: "40px 36px",
              position: "relative",
              overflow: "hidden",
              opacity: 0,
              transform: "translateY(40px)",
              transition: "background 0.3s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--surface)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "var(--bg)";
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: "rgba(108,99,255,0.1)",
                border: "1px solid rgba(108,99,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
                marginBottom: 20,
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
            >
              {f.icon}
            </div>
            <div style={{ fontFamily: "var(--font-syne)", fontSize: 18, fontWeight: 700, marginBottom: 12 }}>
              {f.name}
            </div>
            <div style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.65 }}>
              {f.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
