"use client";

import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 500,
        padding: "20px 48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        background: scrolled ? "rgba(5,5,7,0.8)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-syne)",
          fontWeight: 800,
          fontSize: 22,
          letterSpacing: "-0.5px",
          background: "linear-gradient(90deg, var(--accent), var(--accent2))",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        NEXUS
      </div>

      <ul
        style={{
          display: "flex",
          gap: 36,
          listStyle: "none",
        }}
        className="hidden md:flex"
      >
        {["Features", "Product", "Reviews", "Pricing"].map((item) => (
          <li key={item}>
            <a
              href={`#${item.toLowerCase()}`}
              style={{
                fontSize: 14,
                color: "var(--text2)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--text)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "var(--text2)")
              }
            >
              {item}
            </a>
          </li>
        ))}
      </ul>

      <button
        style={{
          background: "var(--accent)",
          color: "#fff",
          border: "none",
          padding: "10px 24px",
          borderRadius: 8,
          fontFamily: "var(--font-space-grotesk)",
          fontSize: 14,
          fontWeight: 600,
          cursor: "none",
          transition: "all 0.2s",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget;
          el.style.background = "var(--accent2)";
          el.style.boxShadow = "0 0 32px var(--glow)";
          el.style.transform = "translateY(-1px)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget;
          el.style.background = "var(--accent)";
          el.style.boxShadow = "none";
          el.style.transform = "translateY(0)";
        }}
      >
        Get Started →
      </button>
    </nav>
  );
}
