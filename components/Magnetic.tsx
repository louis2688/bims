"use client";

import { ReactNode, useEffect, useRef } from "react";
import { gsap } from "gsap";

// Magnetic CTA wrapper: the child gently shifts (max ~`strength`px) toward the
// cursor while hovered, springing back on leave. GSAP quickTo keeps the tween
// interruptible and cheap (transform-only). Skipped entirely for touch
// devices and prefers-reduced-motion users — element stays 100% functional.
export function Magnetic({
  children,
  strength = 5,
  className = "",
}: {
  children: ReactNode;
  strength?: number; // max px offset toward the cursor
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.4, ease: "power3.out" });

    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo((dx / (r.width / 2)) * strength);
      yTo((dy / (r.height / 2)) * strength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
      gsap.killTweensOf(el);
    };
  }, [strength]);

  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}
