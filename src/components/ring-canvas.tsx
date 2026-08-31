import { useEffect, useRef } from "react";
import type { FighterId } from "@/lib/botcast/types";
import { FIGHTER_IDS } from "@/lib/botcast/types";

const COLORS: Record<FighterId, string> = {
  GROK: "#d4d4d8",
  CLAUDE: "#a8b4c4",
  GEMINI: "#8fa3b8",
  GPT: "#b8b8c0",
};

export function RingCanvas({
  active,
  reduced,
}: {
  active: FighterId | null;
  reduced: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let last = performance.now();
    let t = 0;

    const draw = (now: number) => {
      let dt = (now - last) / 1000;
      last = now;
      if (dt > 0.1) dt = 0.1;
      t += dt;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h * 0.55;
      const rx = Math.min(w, h) * 0.36;
      const ry = rx * 0.38;

      ctx.strokeStyle = "rgba(244,244,245,0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "rgba(244,244,245,0.04)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 0.55, ry * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();

      FIGHTER_IDS.forEach((id, i) => {
        const a = -Math.PI / 2 + (i * Math.PI) / 2;
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * ry;
        const on = activeRef.current === id;
        const pulse = reduced ? 1 : 1 + (on ? 0.08 * Math.sin(t * 6) : 0);
        const r = (on ? 16 : 11) * pulse;
        ctx.fillStyle = COLORS[id];
        ctx.globalAlpha = on ? 1 : 0.55;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#0a0a0b";
        ctx.font = "600 9px IBM Plex Sans, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(id.slice(0, 1), x, y);
      });

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return (
    <canvas
      ref={ref}
      className="h-[220px] w-full md:h-[280px]"
      aria-hidden
    />
  );
}
