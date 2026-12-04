"use client";

import { useRef } from "react";
import { hud, ink, tag, useCanvasLoop, type DrawFn } from "./useCanvasLoop";

type Thing = {
  label: string;
  kind: "person" | "box" | "round";
  cx: number; cy: number; // centre, as a fraction of the frame
  ax: number; ay: number; // drift amplitude
  fx: number; fy: number; // drift speed
  w: number; h: number;   // size, as a fraction of frame height
};

const things: Thing[] = [
  { label: "person", kind: "person", cx: 0.24, cy: 0.56, ax: 0.07, ay: 0.02, fx: 0.31, fy: 0.53, w: 0.17, h: 0.46 },
  { label: "person", kind: "person", cx: 0.58, cy: 0.52, ax: 0.09, ay: 0.02, fx: 0.23, fy: 0.41, w: 0.15, h: 0.42 },
  { label: "backpack", kind: "box", cx: 0.83, cy: 0.66, ax: 0.03, ay: 0.03, fx: 0.37, fy: 0.29, w: 0.15, h: 0.17 },
  { label: "cup", kind: "round", cx: 0.42, cy: 0.79, ax: 0.05, ay: 0.01, fx: 0.47, fy: 0.61, w: 0.08, h: 0.09 },
];

export const drawVision: DrawFn = (ctx, w, h, t, mono) => {
  // Floor grid
  ctx.strokeStyle = ink.rule;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.55;
  for (let x = 0; x <= w; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x + 0.5, 0);
    ctx.lineTo(x + 0.5, h);
    ctx.stroke();
  }
  for (let y = 0; y <= h; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y + 0.5);
    ctx.lineTo(w, y + 0.5);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  things.forEach((thing, i) => {
    const cx = (thing.cx + Math.sin(t * thing.fx + i) * thing.ax) * w;
    const cy = (thing.cy + Math.cos(t * thing.fy + i * 2) * thing.ay) * h;
    const s = Math.min(h, w * 0.8);
    const bw = thing.w * s;
    const bh = thing.h * s;
    const x = cx - bw / 2;
    const y = cy - bh / 2;

    // The object itself: a flat silhouette
    ctx.fillStyle = "#1b3a35";
    if (thing.kind === "person") {
      const r = bw * 0.24;
      ctx.beginPath();
      ctx.arc(cx, y + r, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(x + bw * 0.1, y + r * 2.2, bw * 0.8, bh - r * 2.2, [bw * 0.3, bw * 0.3, 4, 4]);
      ctx.fill();
    } else if (thing.kind === "box") {
      ctx.beginPath();
      ctx.roundRect(x, y, bw, bh, 6);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.roundRect(x, y, bw, bh, [2, 2, bw / 2, bw / 2]);
      ctx.fill();
    }

    // The detection: lags and jitters a little, like a real tracker
    const jx = Math.sin(t * 7 + i) * 1.5;
    const jy = Math.cos(t * 6 + i) * 1.5;
    const pad = 6;
    ctx.strokeStyle = ink.signal;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x - pad + jx, y - pad + jy, bw + pad * 2, bh + pad * 2);
    const conf = 0.86 + 0.12 * (0.5 + 0.5 * Math.sin(t * 1.3 + i * 1.7));
    tag(ctx, `${thing.label} ${conf.toFixed(2)}`, x - pad + jx, y - pad + jy, mono);
  });

  // Scan line
  const sy = ((t * 0.22) % 1) * h;
  ctx.fillStyle = ink.signal;
  ctx.globalAlpha = 0.18;
  ctx.fillRect(0, sy, w, 1);
  ctx.globalAlpha = 1;

  // HUD
  const blink = Math.floor(t * 1.6) % 2 === 0;
  ctx.fillStyle = blink ? ink.signal : ink.rule;
  ctx.beginPath();
  ctx.arc(21, 23, 5, 0, Math.PI * 2);
  ctx.fill();
  hud(ctx, "REC  cam_01", 34, 28, mono, "left", ink.soft);
  hud(ctx, "yolov11n · 11.8 ms", w - 16, 28, mono, "right");
  hud(ctx, `frame ${String(Math.floor(t * 30)).padStart(6, "0")}`, 16, h - 16, mono);
  hud(ctx, `${things.length} objects`, w - 16, h - 16, mono, "right");
};

export default function VisionDemo({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useCanvasLoop(ref, drawVision);
  return (
    <canvas
      ref={ref}
      className="block h-full w-full font-mono"
      role="img"
      aria-label={label}
    />
  );
}
