"use client";

import { useEffect, useRef } from "react";

export function PortfolioEffects() {
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const cleanupTilt: Array<() => void> = [];
    let frame = 0;

    root.dataset.motionReady = "true";

    for (const item of revealItems) {
      const delay = Number(item.dataset.revealDelay ?? 0);
      item.style.setProperty("--reveal-delay", `${delay}ms`);
    }

    const revealObserver = reducedMotion.matches || !("IntersectionObserver" in window)
      ? null
      : new IntersectionObserver(
          (entries, observer) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          },
          { rootMargin: "0px 0px -10%", threshold: 0.08 },
        );

    if (revealObserver) {
      revealItems.forEach((item) => revealObserver.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    if (!reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((item) => {
        const handlePointerMove = (event: PointerEvent) => {
          const bounds = item.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width;
          const y = (event.clientY - bounds.top) / bounds.height;

          item.style.setProperty("--tilt-x", `${(0.5 - y) * 3.5}deg`);
          item.style.setProperty("--tilt-y", `${(x - 0.5) * 4.5}deg`);
          item.style.setProperty("--spot-x", `${x * 100}%`);
          item.style.setProperty("--spot-y", `${y * 100}%`);
        };

        const resetTilt = () => {
          item.style.setProperty("--tilt-x", "0deg");
          item.style.setProperty("--tilt-y", "0deg");
          item.style.setProperty("--spot-x", "50%");
          item.style.setProperty("--spot-y", "50%");
        };

        item.addEventListener("pointermove", handlePointerMove);
        item.addEventListener("pointerleave", resetTilt);
        cleanupTilt.push(() => {
          item.removeEventListener("pointermove", handlePointerMove);
          item.removeEventListener("pointerleave", resetTilt);
        });
      });
    }

    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
        progressRef.current?.style.setProperty("transform", `scaleX(${progress})`);
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      cancelAnimationFrame(frame);
      revealObserver?.disconnect();
      cleanupTilt.forEach((cleanup) => cleanup());
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      delete root.dataset.motionReady;
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={progressRef} />
    </div>
  );
}
