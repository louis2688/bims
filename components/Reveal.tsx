"use client";

import { ReactNode, useEffect, useRef } from "react";

// Scroll-entry reveal: adds .reveal-in when the element enters the viewport,
// letting the CSS in globals.css run a staggered fade + translateY(20px) rise.
// GPU-only (opacity/transform); content stays in the DOM for SEO and a11y.
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number; // ms stagger offset, applied via --reveal-delay
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        // Reveal when entering the viewport — or if already scrolled past
        // (fast jumps can skip the intersecting frame entirely).
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          el.classList.add("reveal-in");
          io.disconnect(); // reveal once — no re-hide on scroll-out
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
