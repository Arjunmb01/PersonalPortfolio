"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import "./styles/Cursor.css";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const cursor = cursorRef.current;
    if (
      !cursor ||
      reducedMotion ||
      window.matchMedia("(pointer: coarse)").matches
    )
      return;
    let hovering = false;
    const xTo = gsap.quickTo(cursor, "x", {
      duration: 0.18,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(cursor, "y", {
      duration: 0.18,
      ease: "power3.out",
    });
    const move = (event: PointerEvent) => {
      if (!hovering) {
        xTo(event.clientX);
        yTo(event.clientY);
      }
    };
    const over = (event: PointerEvent) => {
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-cursor]")
          : null;
      if (!target) return;
      if (target.dataset.cursor === "icons") {
        const rect = target.getBoundingClientRect();
        hovering = true;
        cursor.classList.add("cursor-icons");
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        xTo(rect.left);
        yTo(rect.top);
      }
      if (target.dataset.cursor === "disable")
        cursor.classList.add("cursor-disable");
    };
    const out = () => {
      hovering = false;
      cursor.classList.remove("cursor-disable", "cursor-icons");
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerout", out, { passive: true });
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
      gsap.killTweensOf(cursor);
    };
  }, [reducedMotion]);
  return <div className="cursor-main" ref={cursorRef} aria-hidden="true" />;
}
