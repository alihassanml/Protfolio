"use client";

import { useCallback, useEffect, useRef } from "react";
import { useCanvasLoop, type DrawFn } from "./useCanvasLoop";
import { drawVision } from "./VisionDemo";
import { drawVoice } from "./VoiceDemo";
import { drawAgent } from "./AgentDemo";

const scenes: { draw: DrawFn; still: number }[] = [
  { draw: drawVision, still: 3.2 },
  { draw: drawVoice, still: 5.2 },
  { draw: drawAgent, still: 4.9 },
];

/** Signals "reduced motion" from the loop: draw each scene's still frame. */
const STILL = -1;

/**
 * The desktop monitor beside the story: one canvas that switches scene when
 * the chapter being read changes, restarting that scene from its first frame.
 */
export default function StoryMonitor({ scene, labels }: { scene: number; labels: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const since = useRef(0);

  useEffect(() => {
    since.current = performance.now();
  }, [scene]);

  const draw = useCallback<DrawFn>(
    (ctx, w, h, t, mono) => {
      const current = scenes[scene] ?? scenes[0];
      const local = t === STILL ? current.still : (performance.now() - since.current) / 1000;
      current.draw(ctx, w, h, local, mono);
    },
    [scene],
  );

  useCanvasLoop(ref, draw, { stillAt: STILL, redrawKey: scene });

  return (
    <canvas
      ref={ref}
      className="block h-full w-full font-mono"
      role="img"
      aria-label={labels[scene] ?? labels[0]}
    />
  );
}
