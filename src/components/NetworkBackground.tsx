"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  isAccent: boolean;
}

export function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    const mouse = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : 600;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(18, Math.min(44, Math.floor((width * height) / 25000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.5 + 1.5,
        isAccent: idx % 3 === 0,
      }));
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= width && y >= 0 && y <= height) {
        mouse.x = x;
        mouse.y = y;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const lineColor =
        theme === "dark" ? "rgba(0, 212, 255, 0.14)" : "rgba(8, 145, 178, 0.13)";
      const mouseLineColor =
        theme === "dark" ? "rgba(0, 212, 255, 0.35)" : "rgba(8, 145, 178, 0.28)";
      const primaryDot =
        theme === "dark" ? "rgba(0, 212, 255, 0.6)" : "rgba(8, 145, 178, 0.5)";
      const secondaryDot =
        theme === "dark" ? "rgba(56, 189, 248, 0.45)" : "rgba(2, 132, 199, 0.38)";

      // Subtle cursor spotlight glow over the architectural grid
      if (mouse.active) {
        const glowRadius = 240;
        const grad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          glowRadius
        );
        if (theme === "dark") {
          grad.addColorStop(0, "rgba(0, 212, 255, 0.12)");
          grad.addColorStop(0.5, "rgba(14, 165, 233, 0.05)");
          grad.addColorStop(1, "rgba(0, 212, 255, 0)");
        } else {
          grad.addColorStop(0, "rgba(8, 145, 178, 0.10)");
          grad.addColorStop(0.5, "rgba(14, 165, 233, 0.04)");
          grad.addColorStop(1, "rgba(8, 145, 178, 0)");
        }
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      const time = performance.now() * 0.0015;
      const maxDist = 150;
      const mouseDist = 185;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReducedMotion) {
          a.x += a.vx;
          a.y += a.vy;

          if (mouse.active) {
            const mdx = mouse.x - a.x;
            const mdy = mouse.y - a.y;
            const mDist = Math.hypot(mdx, mdy);
            if (mDist > 12 && mDist < mouseDist) {
              // Subtle attraction toward cursor
              a.x += (mdx / mDist) * 0.22;
              a.y += (mdy / mDist) * 0.22;
            }
          }

          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            ctx.beginPath();
            ctx.strokeStyle = lineColor;
            ctx.globalAlpha = 1 - dist / maxDist;
            ctx.lineWidth = 1;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const mdx = a.x - mouse.x;
          const mdy = a.y - mouse.y;
          const mDist = Math.hypot(mdx, mdy);
          if (mDist < mouseDist) {
            const strength = 1 - mDist / mouseDist;
            ctx.beginPath();
            ctx.strokeStyle = mouseLineColor;
            ctx.globalAlpha = strength * 0.85;
            ctx.lineWidth = 1.15;
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();

            // Traveling data-packet pulse along active cursor connections
            const t = (time + i * 0.27) % 1;
            const px = a.x + (mouse.x - a.x) * t;
            const py = a.y + (mouse.y - a.y) * t;
            ctx.beginPath();
            ctx.globalAlpha = strength * 0.95;
            ctx.fillStyle = primaryDot;
            ctx.arc(px, py, 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.globalAlpha = 1;
      for (const n of nodes) {
        ctx.fillStyle = n.isAccent ? primaryDot : secondaryDot;
        if (n.isAccent) {
          // Crisp rotated square tech node for visual contrast
          ctx.save();
          ctx.translate(n.x, n.y);
          ctx.rotate(Math.PI / 4);
          const s = n.radius * 1.5;
          ctx.fillRect(-s / 2, -s / 2, s, s);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.cancelAnimationFrame(animationId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
