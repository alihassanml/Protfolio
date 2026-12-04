"use client";

import { useRef } from "react";
import { hud, ink, useCanvasLoop, type DrawFn } from "./useCanvasLoop";

const CYCLE = 9;

/** One turn of a voice agent: caller speaks, a tool runs, the agent answers. */
const script = [
  { from: 0, to: 2.8, who: "caller", text: "Can you move my booking to 8 pm tonight?" },
  { from: 2.9, to: 3.9, who: "tool", text: "calendar.reschedule(time=\"20:00\")  ✓ 212 ms" },
  { from: 4.0, to: 6.8, who: "agent", text: "Done. You're booked for 8 pm, table for two." },
];

function amplitude(x: number, t: number) {
  // Syllable-like envelope: a few beating sines, gated into bursts
  const s = Math.sin(x * 0.09 + t * 9) * Math.sin(x * 0.023 - t * 3.1) + 0.4 * Math.sin(x * 0.31 + t * 14);
  const gate = 0.55 + 0.45 * Math.sin(t * 5.3);
  return Math.abs(s) * gate;
}

export const drawVoice: DrawFn = (ctx, w, h, t, mono) => {
  const local = t % CYCLE;
  const speaking = script.find((line) => line.who !== "tool" && local >= line.from && local <= line.to);
  const thinking = local > 2.8 && local < 4.0;

  // Waveform
  const narrow = w < 480;
  const mid = h * (narrow ? 0.3 : 0.42);
  const step = 6;
  const maxH = h * (narrow ? 0.18 : 0.26);
  for (let x = 16; x < w - 16; x += step) {
    const edge = Math.min(1, (x - 16) / 60, (w - 16 - x) / 60);
    let a = 0.04;
    if (speaking) {
      const fade = Math.min(1, (local - speaking.from) * 3, (speaking.to - local) * 3);
      a = Math.max(0.04, amplitude(x, t) * fade);
    }
    const bh = Math.max(2, a * maxH * edge);
    ctx.fillStyle = speaking?.who === "agent" ? ink.signal : ink.paper;
    ctx.globalAlpha = speaking ? 0.9 : 0.35;
    ctx.fillRect(x, mid - bh, 2, bh * 2);
  }
  ctx.globalAlpha = 1;

  if (thinking) {
    const r = 5 + Math.sin(local * 10) * 2;
    ctx.strokeStyle = ink.signal;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(w / 2, mid, r + 6, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Transcript, typed in as it is spoken
  ctx.font = `400 ${w < 480 ? 14 : 15}px ${mono}`;
  ctx.textBaseline = "alphabetic";
  let y = h * (narrow ? 0.56 : 0.74);
  for (const line of script) {
    if (local < line.from) break;
    const chars = Math.floor((local - line.from) * (line.who === "tool" ? 60 : 22));
    const label = line.who.padEnd(7, " ");
    ctx.fillStyle = line.who === "agent" ? ink.signal : ink.mute;
    ctx.fillText(label, 16, y);
    ctx.fillStyle = line.who === "tool" ? ink.mute : ink.paper;
    const text = line.text.slice(0, chars);
    const offset = ctx.measureText(label).width + 6;
    // Wrap long lines on narrow panels
    const room = w - 32 - offset;
    if (ctx.measureText(text).width > room) {
      let cut = text.length;
      while (cut > 0 && ctx.measureText(text.slice(0, cut)).width > room) cut = text.lastIndexOf(" ", cut - 1);
      ctx.fillText(text.slice(0, cut), 16 + offset, y);
      y += 21;
      ctx.fillText(text.slice(cut + 1), 16 + offset, y);
    } else {
      ctx.fillText(text, 16 + offset, y);
    }
    y += 26;
  }

  hud(ctx, "mic · 16 kHz", 16, 28, mono, "left", ink.soft);
  hud(ctx, "latency 640 ms", w - 16, 28, mono, "right");
};

export default function VoiceDemo({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useCanvasLoop(ref, drawVoice, { stillAt: 5.2 });
  return (
    <canvas
      ref={ref}
      className="block h-full w-full font-mono"
      role="img"
      aria-label={label}
    />
  );
}
