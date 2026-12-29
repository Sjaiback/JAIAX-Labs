"use client";
import { useEffect, useRef } from "react";

/** A single, progressive entrance for each collection; reading content stays still. */
export function JournalMotion() {
  const marker = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = marker.current?.closest("main");
    if (!root) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (media.matches) return;
        const animation = entry.target.animate(
          [{ opacity: 0.3, transform: "translateY(24px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 600, easing: "cubic-bezier(0.23, 1, 0.32, 1)" },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
      });
    }, { threshold: 0.08 });
    root.querySelectorAll(".journal-grid,.article-visual,.story-key-idea,.article-playground").forEach(node => observer.observe(node));
    const stop = () => { if (media.matches) animations.forEach(animation => animation.cancel()); };
    media.addEventListener("change", stop);
    return () => { observer.disconnect(); animations.forEach(animation => animation.cancel()); media.removeEventListener("change", stop); };
  }, []);
  return <span ref={marker} hidden />;
}
