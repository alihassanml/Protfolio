"use client";

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import VisionDemo from "./demos/VisionDemo";
import VoiceDemo from "./demos/VoiceDemo";
import AgentDemo from "./demos/AgentDemo";
import StoryMonitor from "./demos/StoryMonitor";

type Proof = { name: string; href: string; note: string };

export type StoryChapter = { title: string; body: string; proof: Proof[] };

const demos: ComponentType<{ label: string }>[] = [VisionDemo, VoiceDemo, AgentDemo];

function Panel({ children }: { children: ReactNode }) {
  return (
    // The monitors show machine output, which reads left to right in every language.
    <div dir="ltr" className="relative h-full w-full overflow-hidden border border-rule bg-panel">
      {children}
    </div>
  );
}

/**
 * Scroll story: on wide screens a sticky monitor shows the live demo for the
 * chapter being read; on phones each chapter carries its own demo.
 */
export default function CapabilityStory({
  heading,
  chapters,
  demoLabels,
}: {
  heading: string;
  chapters: StoryChapter[];
  demoLabels: string[];
}) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="story-heading" className="border-t border-rule">
      <div className="wrap pt-20 md:pt-28">
        <h2 id="story-heading" className="title max-w-[18ch]">
          {heading}
        </h2>
      </div>

      <div className="wrap mt-10 grid gap-x-12 md:mt-4 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {chapters.map((chapter, i) => {
            const Demo = demos[i];
            return (
              <article
                key={chapter.title}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-index={i}
                className="flex min-h-0 flex-col justify-center py-12 lg:min-h-[70vh] lg:py-0"
              >
                <div className="mb-8 aspect-[4/3] lg:hidden">
                  <Panel>
                    <Demo label={demoLabels[i]} />
                  </Panel>
                </div>

                <h3 className={`title transition-colors duration-500 ${active === i ? "" : "lg:text-paper-mute"}`}>
                  {chapter.title}
                </h3>
                <p className="lead mt-5 max-w-md">{chapter.body}</p>
                <ul className="mt-8 max-w-md border-t border-rule">
                  {chapter.proof.map((item) => (
                    <li key={item.name} className="border-b border-rule">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex min-h-14 items-center justify-between gap-4 py-3 transition-colors hover:text-signal"
                      >
                        <span className="min-w-0">{item.name}</span>
                        <span className="small shrink-0 transition-colors group-hover:text-signal">
                          {item.note} <span aria-hidden className="inline-block rtl:-scale-x-100">↗</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="hidden lg:col-span-7 lg:block">
          <div className="sticky top-[max(5rem,calc(50vh-20rem))] h-[min(72vh,40rem)]">
            <Panel>
              <StoryMonitor scene={active} labels={demoLabels} />
            </Panel>
          </div>
        </div>
      </div>
    </section>
  );
}
