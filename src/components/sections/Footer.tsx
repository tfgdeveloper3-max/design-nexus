"use client";

const links = ["Privacy", "Terms", "Docs", "Blog", "GitHub"];

export default function Footer() {
  return (
    <footer
      style={{
        padding: "48px",
        borderTop: "1px solid var(--border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 20,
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

      <div style={{ display: "flex", gap: 28 }}>
        {links.map((link) => (
          <a
            key={link}
            href="#"
            style={{ fontSize: 13, color: "var(--text3)", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text2)")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text3)")}
          >
            {link}
          </a>
        ))}
      </div>

      <div style={{ fontSize: 13, color: "var(--text3)" }}>
        © 2026 Nexus Technologies, Inc.
      </div>
    </footer>
  );
}
