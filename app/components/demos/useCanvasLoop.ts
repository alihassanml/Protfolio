"use client";

import { useEffect, useRef, type RefObject } from "react";

/** Draws one frame. `t` is seconds since start; `mono` is the page's mono font family. */
export type DrawFn = (
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  mono: string,
) => void;

/** Colours mirror the @theme tokens in globals.css. */
export const ink = {
  ground: "#0b1f1d",
  panel: "#0f2724",
  rule: "#21403b",
  paper: "#eef3f0",
  soft: "#b5c6c1",
  mute: "#88a39c",
  signal: "#5fd4b0",
};

type LoopOptions = {
  /** Time (seconds) of the single frame drawn under reduced motion. */
  stillAt?: number;
  /** Change this to force an immediate redraw, e.g. when the scene switches. */
  redrawKey?: unknown;
};

/**
 * Runs `draw` on a DPR-aware canvas while it is on screen. The canvas is
 * repainted whenever it could have been left blank: on resize, when it scrolls
 * into view, when the tab becomes visible again, when the browser restores a
 * discarded 2D context, and when `redrawKey` changes. Under reduced motion it
 * draws a single still frame at `stillAt`.
 */
export function useCanvasLoop(
  ref: RefObject<HTMLCanvasElement | null>,
  draw: DrawFn,
  { stillAt = 3.2, redrawKey }: LoopOptions = {},
) {
  const drawRef = useRef(draw);
  const paintRef = useRef<() => void>(() => {});

  useEffect(() => {
    drawRef.current = draw;
    paintRef.current();
  }, [draw, redrawKey]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mono = getComputedStyle(canvas).fontFamily || "monospace";
    const start = performance.now();
    let raf = 0;
    let visible = false;
    let w = 0;
    let h = 0;

    const now = () => (reduced ? stillAt : (performance.now() - start) / 1000);

    const paint = () => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      drawRef.current(ctx, w, h, now(), mono);
    };
    paintRef.current = paint;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return; // hidden; the observer fires again when shown
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    };

    const loop = () => {
      paint();
      raf = requestAnimationFrame(loop);
    };

    const sync = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!visible || document.hidden) return;
      paint();
      if (!reduced) raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    // Chromium can discard a 2D canvas's backing store and restore it blank.
    canvas.addEventListener("contextrestored", resize);
    document.addEventListener("visibilitychange", sync);
    resize();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("contextrestored", resize);
      document.removeEventListener("visibilitychange", sync);
      paintRef.current = () => {};
    };
  }, [ref, stillAt]);
}

/** Small filled label, like a detector's class tag. */
export function tag(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  mono: string,
  bg = ink.signal,
  fg = ink.ground,
) {
  ctx.font = `500 13px ${mono}`;
  const pad = 6;
  const tw = ctx.measureText(text).width;
  // Keep the tag inside the frame, as a detector's overlay would
  const maxX = ctx.canvas.clientWidth - tw - pad * 2 - 2;
  x = Math.max(2, Math.min(x, maxX));
  y = Math.max(23, y);
  ctx.fillStyle = bg;
  ctx.fillRect(x, y - 21, tw + pad * 2, 21);
  ctx.fillStyle = fg;
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + pad, y - 10);
}

export function hud(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  mono: string,
  align: CanvasTextAlign = "left",
  color = ink.mute,
) {
  ctx.font = `400 13px ${mono}`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(text, x, y);
  ctx.textAlign = "left";
}
