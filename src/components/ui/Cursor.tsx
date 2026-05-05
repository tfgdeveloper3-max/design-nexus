"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      gsap.to(cursor, { x: mx, y: my, duration: 0.1 });
    };

    const animRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      gsap.set(ring, { x: rx, y: ry });
      requestAnimationFrame(animRing);
    };
    animRing();

    document.addEventListener("mousemove", onMouseMove);

    const interactiveEls = document.querySelectorAll(
      "a, button, .feature-card, .bento-card, .testi-card"
    );
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        gsap.to(cursor, { width: 32, height: 32, duration: 0.2 });
        gsap.to(ring, { scale: 1.5, opacity: 0.4, duration: 0.2 });
      });
      el.addEventListener("mouseleave", () => {
        gsap.to(cursor, { width: 12, height: 12, duration: 0.2 });
        gsap.to(ring, { scale: 1, opacity: 1, duration: 0.2 });
      });
    });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        style={{
          width: 12,
          height: 12,
          background: "var(--accent)",
          borderRadius: "50%",
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate(-50%, -50%)",
          mixBlendMode: "difference",
        }}
      />
      <div
        ref={ringRef}
        style={{
          width: 40,
          height: 40,
          border: "1px solid rgba(108,99,255,0.5)",
          borderRadius: "50%",
          position: "fixed",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 9998,
          transform: "translate(-50%, -50%)",
        }}
      />
    </>
  );
}
