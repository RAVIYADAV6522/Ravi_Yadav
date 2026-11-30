"use client";

import { useEffect, useState } from "react";
import { PortfolioLoadProvider } from "@/components/PortfolioLoadContext";

const SEEN_KEY = "ry-intro-seen";
/** Must match the `.page-loader` animation delay + duration in globals.css. */
const INTRO_MS = 1050;

/**
 * Branded "RY" intro, shown once per browser session.
 *
 * It is rendered into the static HTML and animated purely with CSS, so it plays
 * and dismisses itself without waiting for JavaScript, fonts or hydration. An
 * inline script in <head> (see layout.tsx) adds `.no-intro` to <html> on repeat
 * visits / reduced motion, which hides it before the first paint.
 */
export function PageLoader({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const skip = document.documentElement.classList.contains("no-intro");
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage blocked: intro just plays again next time */
    }
    if (skip) {
      setReady(true);
      setMounted(false);
      return;
    }
    const id = window.setTimeout(() => {
      setReady(true);
      setMounted(false);
    }, INTRO_MS);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <PortfolioLoadProvider ready={ready}>
      {children}
      {mounted && (
        <div
          className="page-loader fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-[var(--background)]"
          role="status"
          aria-label="Loading"
        >
          <LoaderSvg />
          <div className="h-[2px] w-32 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div className="page-loader__bar h-full w-1/2 rounded-full bg-gradient-to-r from-accent-mint via-accent-lavender to-accent-coral" />
          </div>
        </div>
      )}
    </PortfolioLoadProvider>
  );
}

/** Script for <head>: hide the intro before first paint when it shouldn't play. */
export const introSkipScript = `try{if(sessionStorage.getItem("${SEEN_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("no-intro")}catch(e){}`;

/** "RY" monogram that draws itself, with the brand gradient. */
function LoaderSvg() {
  const strokes = [
    "M14 70 V12 H40 a17 17 0 0 1 0 34 H14", // R bowl
    "M36 46 L56 70", // R leg
    "M66 12 L86 42 L106 12", // Y arms
    "M86 42 V70", // Y stem
  ];
  return (
    <svg
      className="page-loader__logo"
      width={150}
      height={100}
      viewBox="0 0 120 82"
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="ry-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2dd4bf" />
          <stop offset="55%" stopColor="#a5b4fc" />
          <stop offset="100%" stopColor="#fca5a5" />
        </linearGradient>
      </defs>
      {strokes.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          className="page-loader__stroke"
          style={{ animationDelay: `${i * 0.09}s` }}
          stroke="url(#ry-grad)"
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}
