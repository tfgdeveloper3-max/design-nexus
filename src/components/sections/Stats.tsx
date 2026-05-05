"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 50, suffix: "K+", label: "Developers" },
  { value: 99.99, suffix: "%", label: "SLA Uptime" },
  { value: 300, suffix: "+", label: "Edge Locations" },
  { value: 10, suffix: "ms", label: "Avg Response" },
];

export default function Stats() {
  const itemRefs = useRef<HTMLDivElement[]>([]);
  const numRefs = useRef<HTMLSpanElement[]>([]);

  useEffect(() => {
    itemRefs.current.forEach((item, i) => {
      const target = stats[i].value;
      const isDecimal = target !== Math.floor(target);

      gsap.to(item, {
        opacity: 1, y: 0, duration: 0.6, delay: i * 0.1,
        scrollTrigger: {
          trigger: item,
          start: "top 85%",
          onEnter: () => {
            gsap.fromTo(
              { v: 0 },
              { v: target },
              {
                duration: 1.8,
                ease: "power2.out",
                onUpdate: function () {
                  const el = numRefs.current[i];
                  if (el) {
                    el.textContent = isDecimal
                      ? (this.targets()[0] as { v: number }).v.toFixed(2)
                      : String(Math.round((this.targets()[0] as { v: number }).v));
                  }
                },
              }
            );
          },
        },
      });
    });
  }, []);

  return (
    <section
      id="stats"
      style={{
        padding: "80px 48px",
        background: "var(--bg2)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 40,
        }}
      >
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            ref={(el) => { if (el) itemRefs.current[i] = el; }}
            style={{ textAlign: "center", opacity: 0, transform: "translateY(30px)" }}
          >
            <span
              style={{
                fontFamily: "var(--font-syne)",
                fontSize: "clamp(40px, 5vw, 64px)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                background: "linear-gradient(135deg, var(--text), var(--accent))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                lineHeight: 1,
                display: "block",
              }}
            >
              <span ref={(el) => { if (el) numRefs.current[i] = el; }}>0</span>
              {stat.suffix}
            </span>
            <span style={{ fontSize: 13, color: "var(--text3)", marginTop: 8, letterSpacing: "0.05em", display: "block" }}>
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
