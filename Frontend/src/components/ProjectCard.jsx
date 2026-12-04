export default function ProjectCard({
  title,
  description,
  tags = [],
  href,
  github,
  art,
  underConstruction = false,
}) {
  return (
    <article className="group relative flex min-h-56 flex-col overflow-hidden rounded-xl border border-border bg-surface p-6 transition duration-200 hover:-translate-y-1 hover:border-accent-border hover:shadow-lg">
      {/* diagonal art slab */}
      {art && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-accent-bg text-accent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
          style={{ clipPath: "polygon(55% 0, 100% 0, 100% 100%, 25% 100%)" }}
        >
          {art}
        </div>
      )}

      {/* under construction ribbon */}
      {underConstruction && (
        <div
          role="img"
          aria-label="Under construction"
          className="ribbon-stripes absolute top-9 -right-12 z-20 w-52 rotate-45 shadow-md"
        >
          <div className="my-1.5 flex h-7 items-center justify-center bg-amber-400 text-[10px] font-black uppercase leading-none tracking-wider text-zinc-900">
            <span className="relative top-0.5">Under construction</span>
          </div>
        </div>
      )}

      {/* content */}
      <div className="relative z-10 flex max-w-[85%] flex-1 flex-col">
        <h3 className="text-xl font-semibold text-text-h">{title}</h3>
        <p className="mt-2 flex-1 leading-relaxed">{description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-accent-border bg-surface px-2 py-0.5 text-xs text-accent"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex gap-4 text-sm font-medium">
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent transition hover:underline"
            >
              Live site →
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text transition hover:text-text-h"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}