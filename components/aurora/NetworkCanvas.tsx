"use client";

import { useEffect, useRef } from "react";

type Node = { x: number; y: number; vx: number; vy: number };
type RequestDot = { from: Node; to: Node; progress: number };

/** Decorative canvas; all essential portfolio content remains ordinary HTML. */
export default function NetworkCanvas({
  className,
  fullPage = false,
}: {
  className?: string;
  fullPage?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !hero || !context) return;
    // Keep the canvas viewport-sized, even when the interaction surface is the
    // entire page. A full document-sized bitmap would waste memory on long pages.
    const interactionSurface = fullPage
      ? (canvas.closest<HTMLElement>("[data-aurora-page]") ?? hero)
      : hero;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const theme = window.matchMedia("(prefers-color-scheme: dark)");
    let width = 0,
      height = 0,
      frame = 0,
      lastTime = 0;
    let visible = true,
      disposed = false;
    let pointer: { x: number; y: number } | null = null;
    let nodes: Node[] = [];
    let requests: RequestDot[] = [];
    let colors = ["#087b51", "#126647", "#b51237"];

    const updateColors = () => {
      colors = theme.matches
        ? ["#3deca6", "#13c68d", "#ff526b"]
        : ["#087b51", "#126647", "#b51237"];
    };
    const draw = (time: number) => {
      frame = 0;
      if (disposed) return;
      const step = Math.min((time - (lastTime || time)) / 16.667, 2);
      lastTime = time;
      context.clearRect(0, 0, width, height);
      const edges: [Node, Node][] = [];
      for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        if (!motion.matches) {
          node.x += node.vx * step;
          node.y += node.vy * step;
          if (pointer) {
            const dx = node.x - pointer.x,
              dy = node.y - pointer.y;
            const distance = Math.hypot(dx, dy);
            if (distance > 0 && distance < 120) {
              const force = (1 - distance / 120) * step;
              node.x += (dx / distance) * force;
              node.y += (dy / distance) * force;
            }
          }
          if (node.x < 0 || node.x > width) node.vx *= -1;
          if (node.y < 0 || node.y > height) node.vy *= -1;
          node.x = Math.max(0, Math.min(width, node.x));
          node.y = Math.max(0, Math.min(height, node.y));
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const distance = Math.hypot(node.x - other.x, node.y - other.y);
          if (distance >= 170) continue;
          edges.push([node, other]);
          context.globalAlpha = (1 - distance / 170) * 0.4;
          context.strokeStyle = colors[1];
          context.beginPath();
          context.moveTo(node.x, node.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
        context.globalAlpha = 0.8;
        context.fillStyle = colors[i % 3];
        context.beginPath();
        context.arc(node.x, node.y, 2.3, 0, Math.PI * 2);
        context.fill();
      }
      if (
        !motion.matches &&
        edges.length &&
        requests.length < 12 &&
        Math.random() < 0.07 * step
      ) {
        const [from, to] = edges[Math.floor(Math.random() * edges.length)];
        requests.push({ from, to, progress: 0 });
      }
      requests = requests.filter((request) => request.progress < 1);
      for (const request of requests) {
        request.progress += 0.009 * step;
        context.globalAlpha = 1;
        context.fillStyle = colors[0];
        context.shadowColor = colors[0];
        context.shadowBlur = 12;
        context.beginPath();
        context.arc(
          request.from.x + (request.to.x - request.from.x) * request.progress,
          request.from.y + (request.to.y - request.from.y) * request.progress,
          3,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
      context.shadowBlur = 0;
      context.globalAlpha = 1;
      if (!motion.matches && visible && !document.hidden)
        frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (motion.matches) requests = [];
      if (visible && !document.hidden) draw(performance.now());
    };
    const resize = () => {
      const rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      nodes = Array.from(
        { length: Math.min(46, Math.round(width / 24)) },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
        }),
      );
      requests = [];
      sync();
    };
    const move = (event: PointerEvent) => {
      if (motion.matches || event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const leave = () => {
      pointer = null;
    };
    const recolor = () => {
      updateColors();
      sync();
    };
    const sizeObserver = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    updateColors();
    resize();
    sizeObserver.observe(hero);
    intersection.observe(hero);
    interactionSurface.addEventListener("pointermove", move, { passive: true });
    interactionSurface.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    theme.addEventListener("change", recolor);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      intersection.disconnect();
      interactionSurface.removeEventListener("pointermove", move);
      interactionSurface.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      theme.removeEventListener("change", recolor);
    };
  }, [fullPage]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
