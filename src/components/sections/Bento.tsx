"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const codeLines = [
  { content: [{ text: "import", cls: "keyword" }, { text: " { deploy } " }, { text: "from", cls: "keyword" }, { text: " ", cls: "" }, { text: "'nexus'", cls: "str" }] },
  { content: [] },
  { content: [{ text: "const", cls: "keyword" }, { text: " app = " }, { text: "deploy", cls: "fn" }, { text: "({" }] },
  { content: [{ text: "  runtime: ", cls: "" }, { text: "'edge'", cls: "str" }, { text: "," }] },
  { content: [{ text: "  regions: ", cls: "" }, { text: "'all'", cls: "str" }, { text: "," }] },
  { content: [{ text: "  ai: ", cls: "" }, { text: "true", cls: "keyword" }] },
  { content: [{ text: "}) " }, { text: "// That's it.", cls: "comment" }] },
];

const colorMap: Record<string, string> = {
  keyword: "#c678dd",
  fn: "#61afef",
  str: "#98c379",
  num: "#d19a66",
  comment: "#5c6370",
};

export default function Bento() {
  const labelRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const codeLinesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.to(labelRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: labelRef.current, start: "top 85%" } });
    gsap.to(titleRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: titleRef.current, start: "top 85%" } });

    cardsRef.current.forEach((card, i) => {
      gsap.to(card, {
        opacity: 1, scale: 1, duration: 0.6, delay: i * 0.08, ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 88%" },
      });
    });

    ScrollTrigger.create({
      trigger: "#bento-code",
      start: "top 80%",
      onEnter: () => {
        gsap.to(codeLinesRef.current, {
          opacity: 1, x: 0, duration: 0.4, stagger: 0.12, ease: "power2.out",
        });
      },
    });
  }, []);

  return (
    <section id="bento" style={{ padding: "120px 48px", maxWidth: 1200, margin: "0 auto" }}>
      <div ref={labelRef} style={{ fontFamily: "var(--font-jetbrains-mono)", fontSize: 12, color: "var(--accent)", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16, opacity: 0, transform: "translateY(20px)" }}>
        // product
      </div>

      <h2 ref={titleRef} style={{ fontFamily: "var(--font-syne)", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: 60, maxWidth: 640, opacity: 0, transform: "translateY(30px)" }}>
        Engineered for<br />
        <span style={{ background: "linear-gradient(135deg, #fff 0%, var(--accent) 50%, var(--accent2) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          the exceptional.
        </span>
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gridTemplateRows: "repeat(2, 280px)", gap: 16 }}>
        {/* Wide card */}
        <div
          className="bento-card"
          ref={(el) => { if (el) cardsRef.current[0] = el; }}
          style={{ gridColumn: "span 2", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: 36, position: "relative", overflow: "hidden", opacity: 0, transform: "scale(0.95)", transition: "border-color 0.3s" }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(108,99,255,0.3)"}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
        >
          <div style={{ position: "absolute", width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)", right: -60, bottom: -60 }} />
          <div style={{ display: "inline-block", background: "rgba(108,99,255,0.12)", border: "1px solid rgba(108,99,255,0.25)", color: "var(--accent)", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 12px", borderRadius: 100, marginBottom: 16 }}>Core Engine</div>
          <div style={{ fontFamily: "var(--font-syne)", fontSize: 22, fontWeight: 800, lineHeight: 1.25, marginBottom: 12 }}>Instant deployments.<br />Global by default.</div>
          <div style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.6 }}>Your code runs on the edge, closer to users than ever.</div>

          {/* Code block */}
          <div id="bento-code" style={{ marginTop: 20, background: "rgba(0,0,0,0.5)", border: "1px solid var(--border2)", borderRadius: 12, padding: 20, fontFamily: "var(--font-jetbrains-mono)", fontSize: 12, lineHeight: 1.8, overflow: "hidden" }}>
            {codeLines.map((line, li) => (
              <div
                key={li}
                ref={(el) => { if (el) codeLinesRef.current[li] = el; }}
                style={{ opacity: 0, transform: "translateX(-10px)", minHeight: "1.4em" }}
              >
                {line.content.map((seg, si) => (
                  <span key={si} style={{ color: seg.cls ? colorMap[seg.cls] : "var(--text2)", fontStyle: seg.cls === "comment" ? "italic" : "normal" }}>
                    {seg.text}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Card 2 */}
        <div
          className="bento-card"
          ref={(el) => { if (el) cardsRef.current[1] = el; }}
          style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: 36, position: "relative", overflow: "hidden", opacity: 0, transform: "scale(0.95)", transition: "border-color 0.3s" }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(108,99,255,0.3)"}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
        >
          <div style={{ display: "inline-block", background: "rgba(168,85,247,0.12)", border: "1px solid rgba(168,85,247,0.25)", color: "var(--accent2)", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 12px", borderRadius: 100, marginBottom: 16 }}>AI-Powered</div>
          <div style={{ fontFamily: "var(--font-syne)", fontSize: 22, fontWeight: 800, lineHeight: 1.25, marginBottom: 12 }}>Smart by design.</div>
          <div style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.6 }}>Embedded AI optimizes your app in real-time. Auto-scaling, caching, and performance tuning — all automatic.</div>
        </div>

        {/* Card 3 */}
        <div
          className="bento-card"
          ref={(el) => { if (el) cardsRef.current[2] = el; }}
          style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: 36, position: "relative", overflow: "hidden", opacity: 0, transform: "scale(0.95)", transition: "border-color 0.3s" }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(108,99,255,0.3)"}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
        >
          <div style={{ display: "inline-block", background: "rgba(34,211,238,0.1)", border: "1px solid rgba(34,211,238,0.2)", color: "var(--accent3)", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 12px", borderRadius: 100, marginBottom: 16 }}>DX First</div>
          <div style={{ fontFamily: "var(--font-syne)", fontSize: 22, fontWeight: 800, lineHeight: 1.25, marginBottom: 12 }}>Ship with confidence.</div>
          <div style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.6 }}>Zero-config CI/CD, instant previews, and rollbacks in one click. Your team stays in flow.</div>
        </div>

        {/* Wide card 2 */}
        <div
          className="bento-card"
          ref={(el) => { if (el) cardsRef.current[3] = el; }}
          style={{ gridColumn: "span 2", background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: 36, position: "relative", overflow: "hidden", opacity: 0, transform: "scale(0.95)", transition: "border-color 0.3s" }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(108,99,255,0.3)"}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}
        >
          <div style={{ display: "inline-block", background: "rgba(108,99,255,0.12)", border: "1px solid rgba(108,99,255,0.25)", color: "var(--accent)", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 12px", borderRadius: 100, marginBottom: 16 }}>Observable</div>
          <div style={{ fontFamily: "var(--font-syne)", fontSize: 22, fontWeight: 800, lineHeight: 1.25, marginBottom: 12 }}>See everything. Miss nothing.</div>
          <div style={{ fontSize: 14, color: "var(--text2)", lineHeight: 1.6 }}>Real-time logs, metrics, and distributed tracing. Built on OpenTelemetry with a UI that doesn&apos;t suck.</div>
        </div>
      </div>
    </section>
  );
}
