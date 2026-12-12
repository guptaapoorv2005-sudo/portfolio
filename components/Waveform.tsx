"use client";
import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";

// Each surface is a family of related paths. The scroll position interpolates
// matching points on adjacent surfaces, so the drawing never cuts on a chapter.
function point(mode: number, t: number, band: number, time: number) {
  const u = band * 2 - 1;
  const phase = t + time * .1;
  const width = 1 + .32 * Math.cos(3 * phase + u * 1.7);
  switch (mode) {
    case 0:
      return [width * Math.cos(2 * phase) + .14 * u, width * Math.sin(2 * phase), .74 * Math.sin(3 * phase + u * 1.7)];
    case 1: {
      const radius = .68 + .28 * Math.cos(phase * 4 + u) + u * .08;
      return [radius * Math.cos(phase) * 1.48, radius * Math.sin(phase), u * .78 + .28 * Math.sin(phase * 2)];
    }
    case 2:
      return [(t / Math.PI - 1) * 1.55, .55 * Math.sin(3 * t + u * 1.4 + time * .18) * Math.sin(t / 2) ** 2, u * .8];
    default: {
      const radius = .68 + .24 * Math.sin(5 * phase + u * 2.4);
      return [radius * Math.cos(phase), u * .94, radius * Math.sin(phase)];
    }
  }
}

export default function Waveform({ progress, paused }: { progress: MotionValue<number>; paused: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const phase = useRef(0);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, width = 0, height = 0, visible = true;
    function paint() {
      if (!ctx || !width || !height) return;
      const ratio = Math.max(0, Math.min(3, progress.get() * 3));
      const a = Math.floor(ratio), b = Math.min(3, a + 1);
      const blend = reduce.matches ? Math.round(ratio - a) : (ratio - a) ** 2 * (3 - 2 * (ratio - a));
      const scale = Math.min(width * .304, height * .34);
      ctx.clearRect(0, 0, width, height);
      const angle = -.45 + Math.sin(phase.current * .075) * .12 + ratio * .22;
      const co = Math.cos(angle), si = Math.sin(angle);
      const lines = 72, samples = 170;
      for (let j = 0; j < lines; j++) {
        const band = j / (lines - 1);
        ctx.beginPath();
        for (let k = 0; k <= samples; k++) {
          const t = k / samples * 2 * Math.PI;
          const first = point(a, t, band, phase.current);
          const next = blend ? point(b, t, band, phase.current) : first;
          const x = first[0] + (next[0] - first[0]) * blend;
          const y = first[1] + (next[1] - first[1]) * blend;
          const z = first[2] + (next[2] - first[2]) * blend;
          const rx = x * co + z * si, rz = z * co - x * si;
          const ry = y * .77 - rz * .64;
          const px = width * .5 + scale * (rx * .97 - ry * .23);
          const py = height * .51 + scale * (ry * .97 + rx * .23);
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        const hue = 173 + 86 * band + 10 * Math.sin(ratio);
        ctx.strokeStyle = "hsla(" + hue + ",90%," + (65 + 9 * Math.sin(band * Math.PI)) + "%," + (.58 + .33 * band) + ")";
        ctx.lineWidth = Math.max(.85, scale / 190);
        ctx.stroke();
      }
    }
    function tick(now: number) {
      frame = 0;
      if (!visible || document.hidden) return;
      if (!last || now - last >= 40) {
        if (last && !paused && !reduce.matches) phase.current += Math.min(now - last, 80) / 1000;
        last = now;
        paint();
      }
      if (!paused && !reduce.matches) frame = requestAnimationFrame(tick);
    }
    function restart() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    }
    function resize() {
      if (!canvas || !ctx) return;
      width = canvas.clientWidth; height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      restart();
    }
    const size = new ResizeObserver(resize);
    const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart(); });
    size.observe(canvas); view.observe(canvas);
    const unsubscribe = progress.on("change", () => { if (!frame && visible) restart(); });
    reduce.addEventListener("change", restart);
    document.addEventListener("visibilitychange", restart);
    resize();
    return () => { cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); unsubscribe(); reduce.removeEventListener("change", restart); document.removeEventListener("visibilitychange", restart); };
  }, [progress, paused]);
  return <canvas ref={ref} aria-hidden="true" />;
}
