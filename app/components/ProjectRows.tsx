import { linkFor, type Category, type Project } from "@/lib/projects";

/** The work as an index: one ruled row per project, linking to the live product or its repository. */
export default function ProjectRows({
  items,
  categoryLabels,
}: {
  items: Project[];
  categoryLabels: Record<Category, string>;
}) {
  return (
    <ol className="border-t border-rule">
      {items.map((project) => (
        <li key={project.slug} className="border-b border-rule">
          <a
            href={linkFor(project)}
            target="_blank"
            rel="noreferrer"
            className="group grid gap-x-10 gap-y-3 py-8 transition-colors duration-300 hover:bg-panel md:grid-cols-[minmax(0,1fr)_14rem_2rem] md:items-baseline md:px-4"
          >
            <span className="min-w-0">
              <span className="item block break-words transition-[color,transform] duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1.5 group-hover:text-signal rtl:group-hover:-translate-x-1.5">
                {project.title}
              </span>
              <span className="mt-3 block max-w-2xl text-paper-soft">{project.blurb}</span>
            </span>

            <span className="small text-paper-soft">
              {categoryLabels[project.category]} · {project.year}
            </span>

            <span
              aria-hidden
              className="hidden text-end text-xl text-paper-mute transition-colors group-hover:text-signal md:block"
            >
              <span className="inline-block rtl:-scale-x-100">↗</span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
