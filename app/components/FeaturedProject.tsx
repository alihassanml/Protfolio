"use client";

import { useEffect, useRef } from "react";

export type PhynxaCopy = {
  label: string;
  body: string;
  video: string;
  visit: string;
  facts: { title: string; body: string }[];
};

/**
 * Phynxa, the main project: its product film starts muted when it scrolls into
 * view and pauses when it leaves. The browser's own controls (play, seek,
 * sound, fullscreen) are always there, so the film still plays where autoplay
 * is blocked, and a visitor's own pause is never overridden by scrolling.
 */
export default function FeaturedProject({ copy }: { copy: PhynxaCopy }) {
  const video = useRef<HTMLVideoElement>(null);
  /** True while a pause comes from scrolling away, not from the visitor. */
  const autoPausing = useRef(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!userPaused.current && el.paused) el.play().catch(() => {});
        } else if (!el.paused) {
          autoPausing.current = true;
          el.pause();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="phynxa-heading" className="tone-light">
      <div className="wrap py-20 md:py-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h2 id="phynxa-heading" className="display lg:col-span-6">
            Phynxa
          </h2>
          <p className="lead lg:col-span-6">
            <span className="text-paper">{copy.label}</span> {copy.body}
          </p>
        </div>

        <div className="mt-12 overflow-hidden border border-rule bg-panel">
          <video
            ref={video}
            className="block aspect-video w-full"
            src="/video/phynxa-web.mp4"
            poster="/video/phynxa-poster.jpg"
            muted
            loop
            playsInline
            controls
            preload="metadata"
            onPlay={() => {
              userPaused.current = false;
            }}
            onPause={() => {
              userPaused.current = !autoPausing.current;
              autoPausing.current = false;
            }}
            aria-label={copy.video}
          />
        </div>

        <div className="mt-6 flex justify-end">
          <a href="https://phynxa.com" target="_blank" rel="noreferrer" className="btn btn-solid">
            {copy.visit} <span aria-hidden className="inline-block rtl:-scale-x-100">↗</span>
          </a>
        </div>

        <ul className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {copy.facts.map((fact) => (
            <li key={fact.title} className="border-t border-paper pt-6">
              <h3 className="item">{fact.title}</h3>
              <p className="mt-3 text-paper-soft">{fact.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
