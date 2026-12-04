"use client";

import { useMemo, useState } from "react";
import ProjectRows from "./ProjectRows";
import { categories, type Category, type Project } from "@/lib/projects";

type Filter = Category | "All";

const filters: Filter[] = ["All", ...categories];

/** Category filter over the full project index. */
export default function ProjectsExplorer({
  items,
  categoryLabels,
  labels,
}: {
  items: Project[];
  categoryLabels: Record<Category, string>;
  labels: { all: string; filter: string; showing: string };
}) {
  const [active, setActive] = useState<Filter>("All");

  const visible = useMemo(
    () => (active === "All" ? items : items.filter((project) => project.category === active)),
    [active, items],
  );

  return (
    <div>
      <div role="group" aria-label={labels.filter} className="flex flex-wrap gap-3">
        {filters.map((filter) => {
          const isActive = filter === active;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(filter)}
              className={`btn px-6 ${isActive ? "btn-solid" : "btn-line text-paper-soft hover:text-paper"}`}
            >
              {filter === "All" ? labels.all : categoryLabels[filter]}
            </button>
          );
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {labels.showing.replace("{shown}", String(visible.length)).replace("{total}", String(items.length))}
      </p>

      <div className="mt-10">
        <ProjectRows items={visible} categoryLabels={categoryLabels} />
      </div>
    </div>
  );
}
