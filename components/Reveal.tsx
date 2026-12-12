"use client";
import { useEffect } from "react";
import { animate, inView } from "motion";
import { usePathname } from "next/navigation";

export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Set<ReturnType<typeof animate>>();
    const stop = inView("[data-reveal]", node => {
      if (reduced.matches) return;
      const animation = animate(node, {opacity:[.35,1], y:[22,0]}, {duration:.52,ease:"easeOut"});
      running.add(animation);
      animation.then(() => running.delete(animation));
    }, {amount:.12});
    return () => { stop(); for (const animation of running) animation.stop(); };
  }, [path]);
  return null;
}
