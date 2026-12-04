"use client";

import { useRef } from "react";
import { hud, ink, useCanvasLoop, type DrawFn } from "./useCanvasLoop";

const nodes = {
  user: { x: 0.1, y: 0.42, label: "user" },
  planner: { x: 0.32, y: 0.42, label: "planner" },
  research: { x: 0.56, y: 0.2, label: "research" },
  analysis: { x: 0.56, y: 0.64, label: "analysis" },
  writer: { x: 0.84, y: 0.42, label: "writer" },
} as const;

type Id = keyof typeof nodes;

const edges: [Id, Id][] = [
  ["user", "planner"],
  ["planner", "research"],
  ["planner", "analysis"],
  ["research", "analysis"],
  ["research", "writer"],
  ["analysis", "writer"],
];

/** The hand-off sequence, with what each agent passes on. */
const route: { from: Id; to: Id; log: string }[] = [
  { from: "user", to: "planner", log: "user → planner: Is NVDA a buy?" },
  { from: "planner", to: "research", log: "planner → research: get filings" },
  { from: "research", to: "analysis", log: "research → analysis: 14 sources" },
  { from: "analysis", to: "writer", log: "analysis → writer: thesis, risks" },
];

const SEG = 1.4;

export const drawAgent: DrawFn = (ctx, w, h, t, mono) => {
  const total = route.length * SEG + 1.6;
  const local = t % total;
  const seg = Math.min(route.length - 1, Math.floor(local / SEG));
  const p = Math.min(1, (local - seg * SEG) / SEG);
  const done = local > route.length * SEG;
  const pos = (id: Id) => ({ x: nodes[id].x * w, y: nodes[id].y * h });

  // Edges
  ctx.lineWidth = 1;
  for (const [a, b] of edges) {
    const A = pos(a);
    const B = pos(b);
    const onRoute = route.some((r, i) => i < seg && r.from === a && r.to === b);
    ctx.strokeStyle = onRoute ? ink.soft : ink.rule;
    ctx.beginPath();
    ctx.moveTo(A.x, A.y);
    ctx.lineTo(B.x, B.y);
    ctx.stroke();
  }

  // Message in flight
  if (!done) {
    const { from, to } = route[seg];
    const A = pos(from);
    const B = pos(to);
    const e = 1 - Math.pow(1 - p, 3);
    const mx = A.x + (B.x - A.x) * e;
    const my = A.y + (B.y - A.y) * e;
    ctx.strokeStyle = ink.signal;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(A.x, A.y);
    ctx.lineTo(mx, my);
    ctx.stroke();
    ctx.fillStyle = ink.signal;
    ctx.beginPath();
    ctx.arc(mx, my, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Nodes
  const activeId: Id = done ? "writer" : p > 0.85 ? route[seg].to : route[seg].from;
  (Object.keys(nodes) as Id[]).forEach((id) => {
    const { x, y } = pos(id);
    const isActive = id === activeId;
    if (isActive) {
      const pulse = (local * 1.8) % 1;
      ctx.strokeStyle = ink.signal;
      ctx.globalAlpha = 1 - pulse;
      ctx.beginPath();
      ctx.arc(x, y, 10 + pulse * 14, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.fillStyle = isActive ? ink.signal : ink.ground;
    ctx.strokeStyle = isActive ? ink.signal : ink.soft;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    hud(ctx, nodes[id].label, x, y + 30, mono, "center", isActive ? ink.paper : ink.mute);
  });

  // Log
  ctx.font = `400 ${w < 480 ? 13 : 14}px ${mono}`;
  // The latest hand-offs, newest last; fewer lines on a small panel
  const shown = done ? route.length : seg + 1;
  const lines = route.slice(0, shown).map((r) => r.log);
  if (done) lines.push("writer → user: report ready");
  const visible = lines.slice(-(h < 360 ? 2 : 3));
  let y = h - 18 - (visible.length - 1) * 21;
  visible.forEach((line, i) => {
    const latest = i === visible.length - 1;
    ctx.fillStyle = latest ? (done ? ink.signal : ink.paper) : ink.mute;
    ctx.fillText(line, 16, y);
    y += 21;
  });

  hud(ctx, "5 agents · hand-off", 16, 28, mono, "left", ink.soft);
  hud(ctx, `step ${done ? route.length : seg + 1}/${route.length}`, w - 16, 28, mono, "right");
};

export default function AgentDemo({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useCanvasLoop(ref, drawAgent, { stillAt: 4.9 });
  return (
    <canvas
      ref={ref}
      className="block h-full w-full font-mono"
      role="img"
      aria-label={label}
    />
  );
}
