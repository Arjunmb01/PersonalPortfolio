"use client";

import { useEffect, useRef, useState, type PropsWithChildren } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Progressive enhancement: content is visible before JS and without observers. */
export function Reveal({
  children,
  className = "",
}: PropsWithChildren<{ className?: string }>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const sync = () => {
      observer?.disconnect();
      element.removeAttribute("data-reveal-pending");
      if (preference.matches || element.dataset.revealed === "true") return;
      element.setAttribute("data-reveal-pending", "true");
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          element.dataset.revealed = "true";
          element.removeAttribute("data-reveal-pending");
          observer?.disconnect();
        },
        { threshold: 0.08 },
      );
      observer.observe(element);
    };
    sync();
    preference.addEventListener("change", sync);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", sync);
    };
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function GlowCard({
  children,
  className = "",
}: PropsWithChildren<{ className?: string }>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const move = (event: PointerEvent) => {
      if (
        event.pointerType === "touch" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const rect = element.getBoundingClientRect();
      element.style.setProperty("--glow-x", `${event.clientX - rect.left}px`);
      element.style.setProperty("--glow-y", `${event.clientY - rect.top}px`);
    };
    element.addEventListener("pointermove", move, { passive: true });
    return () => element.removeEventListener("pointermove", move);
  }, []);
  return (
    <div ref={ref} className={className} data-glow-card>
      {children}
    </div>
  );
}

export function CountUp({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let completed = false;
    const finish = () => {
      cancelAnimationFrame(frame);
      element.textContent = `${value}${suffix}`;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || completed) return;
        completed = true;
        observer.disconnect();
        if (preference.matches) return finish();
        const start = performance.now();
        const draw = (time: number) => {
          const progress = Math.min((time - start) / 1200, 1);
          element.textContent = `${Math.round(value * (1 - (1 - progress) ** 3))}${suffix}`;
          if (progress < 1) frame = requestAnimationFrame(draw);
        };
        frame = requestAnimationFrame(draw);
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    preference.addEventListener("change", finish);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      preference.removeEventListener("change", finish);
    };
  }, [value, suffix]);
  return (
    <>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <span ref={ref} className={className} aria-hidden="true">
        {value}
        {suffix}
      </span>
    </>
  );
}

export function Typewriter({
  phrases,
  className,
}: {
  phrases: readonly string[];
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [text, setText] = useState(phrases[0] ?? "");
  useEffect(() => {
    if (reduced || !phrases.length) return;
    let word = 0,
      character = phrases[0].length,
      deleting = true;
    let timeout: ReturnType<typeof setTimeout>;
    const tick = () => {
      const phrase = phrases[word];
      character += deleting ? -1 : 1;
      setText(phrase.slice(0, character));
      let delay = deleting ? 35 : 75;
      if (!deleting && character === phrase.length) {
        deleting = true;
        delay = 1600;
      } else if (deleting && character === 0) {
        deleting = false;
        word = (word + 1) % phrases.length;
        delay = 300;
      }
      timeout = setTimeout(tick, delay);
    };
    timeout = setTimeout(tick, 1800);
    return () => clearTimeout(timeout);
  }, [phrases, reduced]);
  return (
    <div className={className}>
      <span className="sr-only">{phrases.join(". ")}</span>
      <span aria-hidden="true">{reduced ? phrases[0] : text}</span>
    </div>
  );
}
