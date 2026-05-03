"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow(): React.JSX.Element {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;

    if (!ring || !dot) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) {
      ring.style.display = "none";
      dot.style.display = "none";
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let ringX = mouseX;
    let ringY = mouseY;
    let dotX = mouseX;
    let dotY = mouseY;

    let raf = 0;

    const show = () => {
      ring.style.opacity = "1";
      dot.style.opacity = "1";
    };

    const hide = () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      dotX += (mouseX - dotX) * 0.3;
      dotY += (mouseY - dotY) * 0.3;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%)`;

      raf = window.requestAnimationFrame(animate);
    };

    const handleMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      show();
    };

    const handleLeave = () => hide();
    const handleVisibility = () => {
      if (document.hidden) hide();
    };

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("visibilitychange", handleVisibility);

    animate();

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: "120px",
          height: "120px",
          borderRadius: "9999px",
          border: "2px solid rgba(255, 210, 20, 0.95)",
          background: "rgba(255, 210, 20, 0.08)",
          boxShadow:
            "0 0 30px rgba(255, 210, 20, 0.45), inset 0 0 18px rgba(255, 210, 20, 0.18)",
          pointerEvents: "none",
          zIndex: 999999,
          opacity: 0,
          transform: "translate3d(-50%, -50%, 0)",
          transition: "opacity 180ms ease",
        }}
      />

      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          width: "18px",
          height: "18px",
          borderRadius: "9999px",
          background: "#ffd21a",
          boxShadow: "0 0 22px rgba(255, 210, 20, 0.95)",
          pointerEvents: "none",
          zIndex: 1000000,
          opacity: 0,
          transform: "translate3d(-50%, -50%, 0)",
          transition: "opacity 180ms ease",
        }}
      />
    </>
  );
}