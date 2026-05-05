"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function ProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const onScroll = () => {
      const progress =
        window.scrollY /
        (document.body.scrollHeight - window.innerHeight);
      gsap.to(bar, { scaleX: progress, duration: 0.1, ease: "none" });
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={barRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        background: "linear-gradient(90deg, var(--accent), var(--accent2), var(--accent3))",
        transformOrigin: "left",
        transform: "scaleX(0)",
        zIndex: 600,
      }}
    />
  );
}
