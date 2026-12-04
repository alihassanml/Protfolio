"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type HeroCopy = {
  before: string;
  words: string[];
  /** What follows each word: a comma, "and", the full stop. */
  joins: string[];
  lead: string;
  seeWork: string;
  startProject: string;
};

/** The opening statement. Each capability in the headline lights up in turn. */
export default function Hero({ copy, contactHref }: { copy: HeroCopy; contactHref: string }) {
  const [active, setActive] = useState(0);
  const count = copy.words.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % count), 2400);
    return () => window.clearInterval(id);
  }, [count]);

  return (
    <section aria-labelledby="hero-heading">
      <div className="wrap pb-20 pt-24 md:pb-28 md:pt-32">
        <h1 id="hero-heading" className="display max-w-[15ch]">
          {copy.before}{" "}
          {copy.words.map((word, i) => (
            <span key={word}>
              <span
                className={`transition-colors duration-500 ${i === active ? "text-paper" : "text-paper-mute"}`}
              >
                {word}
              </span>
              {copy.joins[i]}
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col gap-10 md:mt-14">
          <p className="lead max-w-2xl">{copy.lead}</p>
          <div className="flex flex-wrap gap-4">
            <a href="#work" className="btn btn-solid">
              {copy.seeWork} <span aria-hidden>↓</span>
            </a>
            <Link href={contactHref} className="btn btn-line">
              {copy.startProject} <span aria-hidden className="inline-block rtl:-scale-x-100">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
