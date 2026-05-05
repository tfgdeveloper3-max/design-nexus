"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const badgeRef = useRef<HTMLDivElement>(null);
  const word1Ref = useRef<HTMLSpanElement>(null);
  const word2Ref = useRef<HTMLSpanElement>(null);
  const word3Ref = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const glow1Ref = useRef<HTMLDivElement>(null);
  const glow2Ref = useRef<HTMLDivElement>(null);
  const glow3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = particlesRef.current;
    if (container) {
      for (let i = 0; i < 80; i++) {
        const p = document.createElement("div");
        p.style.cssText = `
          position:absolute;
          width:${Math.random() * 2 + 1}px;
          height:${Math.random() * 2 + 1}px;
          background:var(--accent);
          border-radius:50%;
          left:${Math.random() * 100}%;
          top:${Math.random() * 100}%;
          opacity:0;
        `;
        container.appendChild(p);
        gsap.to(p, {
          opacity: Math.random() * 0.6 + 0.1,
          duration: Math.random() * 3 + 2,
          repeat: -1,
          yoyo: true,
          delay: Math.random() * 4,
          y: -(Math.random() * 80 + 20),
          ease: "sine.inOut",
        });
      }
    }

    const words = [word1Ref.current, word2Ref.current, word3Ref.current];
    gsap.set(badgeRef.current, { opacity: 0, y: 20 });
    gsap.set(words, { opacity: 0, y: 80, rotateX: 30 });
    gsap.set(subRef.current, { opacity: 0, y: 20 });
    gsap.set(actionsRef.current, { opacity: 0, y: 20 });

    const tl = gsap.timeline({ delay: 0.3 });
    tl.to(badgeRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" })
      .to(words, {
        opacity: 1, y: 0, rotateX: 0,
        duration: 0.8, stagger: 0.12,
        ease: "power4.out", transformOrigin: "50% 100%",
      }, "-=0.2")
      .to(subRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.4")
      .to(actionsRef.current, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, "-=0.4");

    const onMouseMove = (e: MouseEvent) => {
      const rx = (e.clientX / window.innerWidth - 0.5) * 30;
      const ry = (e.clientY / window.innerHeight - 0.5) * 30;
      gsap.to(glow1Ref.current, { x: rx, y: ry, duration: 1, ease: "power1.out" });
      gsap.to(glow2Ref.current, { x: -rx * 0.7, y: -ry * 0.7, duration: 1.2, ease: "power1.out" });
      gsap.to(glow3Ref.current, { x: rx * 0.5, y: ry * 0.5, duration: 0.8, ease: "power1.out" });
    };

    document.addEventListener("mousemove", onMouseMove);
    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      container?.replaceChildren();
    };
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        padding: "120px 24px 80px",
        overflow: "hidden",
      }}
    >
      {/* Grid bg */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
        maskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
        pointerEvents: "none",
      }} />

      {/* Glows */}
      <div ref={glow1Ref} style={{ position: "absolute", width: 700, height: 700, background: "radial-gradient(circle, rgba(108,99,255,0.18) 0%, transparent 70%)", top: "50%", left: "50%", transform: "translate(-50%,-50%)", pointerEvents: "none", zIndex: 0 }} />
      <div ref={glow2Ref} style={{ position: "absolute", width: 400, height: 400, background: "radial-gradient(circle, rgba(168,85,247,0.14) 0%, transparent 70%)", top: "30%", left: "20%", pointerEvents: "none", zIndex: 0 }} />
      <div ref={glow3Ref} style={{ position: "absolute", width: 300, height: 300, background: "radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 70%)", bottom: "20%", right: "15%", pointerEvents: "none", zIndex: 0 }} />

      {/* Particles */}
      <div ref={particlesRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }} />

      {/* Badge */}
      <div ref={badgeRef} style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        background: "rgba(108,99,255,0.1)", border: "1px solid rgba(108,99,255,0.3)",
        borderRadius: 100, padding: "6px 16px 6px 8px",
        fontSize: 12, fontWeight: 500, color: "var(--accent)",
        letterSpacing: "0.05em", marginBottom: 32,
        position: "relative", zIndex: 1,
      }}>
        <span style={{ width: 6, height: 6, background: "var(--accent)", borderRadius: "50%", animation: "pulse-dot 2s infinite", display: "inline-block", flexShrink: 0 }} />
        Now in Public Beta — Join 50k+ developers
      </div>

      {/* Title */}
      <h1 style={{
        fontFamily: "var(--font-syne)",
        fontSize: "clamp(48px, 7vw, 96px)",
        fontWeight: 800, lineHeight: 1.0,
        letterSpacing: "-0.03em", textAlign: "center",
        maxWidth: 900, position: "relative", zIndex: 1,
      }}>
        <span style={{ display: "block", paddingBottom: 6 }}>
          <span ref={word1Ref} style={{ display: "inline-block", marginRight: "0.25em" }}>Build.</span>
          <span ref={word2Ref} style={{ display: "inline-block" }}>Ship.</span>
        </span>
        <span style={{ display: "block", paddingBottom: 6 }}>
          <span ref={word3Ref} style={{
            display: "inline-block",
            background: "linear-gradient(135deg, #fff 0%, var(--accent) 50%, var(--accent2) 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          }}>
            Dominate.
          </span>
        </span>
      </h1>

      {/* Subtitle */}
      <p ref={subRef} style={{
        fontSize: "clamp(15px, 1.8vw, 18px)", color: "var(--text2)",
        textAlign: "center", maxWidth: 560, lineHeight: 1.7,
        marginTop: 24, position: "relative", zIndex: 1,
      }}>
        The only platform you need to build extraordinary products. Ship 10x faster with AI-powered infrastructure that actually works.
      </p>

      {/* Buttons */}
      <div ref={actionsRef} style={{
        display: "flex", gap: 16, marginTop: 40,
        flexWrap: "wrap", justifyContent: "center",
        position: "relative", zIndex: 1,
      }}>
        <button
          style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))", color: "#fff", border: "none", padding: "14px 32px", borderRadius: 10, fontFamily: "var(--font-space-grotesk)", fontSize: 15, fontWeight: 600, cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s" }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(108,99,255,0.4)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
        >
          Start for Free →
        </button>
        <button
          style={{ background: "transparent", color: "var(--text2)", border: "1px solid var(--border2)", padding: "14px 32px", borderRadius: 10, fontFamily: "var(--font-space-grotesk)", fontSize: 15, fontWeight: 500, cursor: "pointer", transition: "all 0.2s" }}
          onMouseEnter={(e) => { e.currentTarget.style.color = "var(--text)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = "var(--text2)"; e.currentTarget.style.borderColor = "var(--border2)"; e.currentTarget.style.background = "transparent"; }}
        >
          Watch Demo ▶
        </button>
      </div>
    </section>
  );
}