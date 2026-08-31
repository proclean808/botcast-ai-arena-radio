import { useEffect, useRef } from "react";
import { FIGHTERS } from "@/lib/botcast/fighters";
import type { FighterId } from "@/lib/botcast/types";
import { FIGHTER_IDS } from "@/lib/botcast/types";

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
      const cy = h * 0.52;
      const rx = Math.min(w, h) * 0.38;
      const ry = rx * 0.4;

      ctx.strokeStyle = "rgba(244,244,245,0.16)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(244,244,245,0.06)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * 0.62, ry * 0.62, 0, 0, Math.PI * 2);
      ctx.stroke();

      FIGHTER_IDS.forEach((id, i) => {
        const a = -Math.PI / 2 + (i * Math.PI) / 2;
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * ry;
        const on = activeRef.current === id;
        const pulse = reduced ? 1 : 1 + (on ? 0.1 * Math.sin(t * 6) : 0);
        const r = (on ? 18 : 13) * pulse;
        const hex = FIGHTERS[id].hex;
        if (on) {
          ctx.fillStyle = hex;
          ctx.globalAlpha = 0.22;
          ctx.beginPath();
          ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = on ? 1 : 0.7;
        ctx.fillStyle = hex;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#07080c";
        ctx.font = "700 10px IBM Plex Sans, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(id.slice(0, 1), x, y + 0.5);
      });

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  return <canvas ref={ref} className="h-[240px] w-full md:h-[300px]" aria-hidden />;
}
