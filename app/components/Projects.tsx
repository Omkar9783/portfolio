import Link from "next/link";
import { Github, ExternalLink, ArrowUpRight } from "lucide-react";
import { projects } from "@/app/data";

// Status badge colors
const statusStyle: Record<string, string> = {
  live: "bg-green-500/10 text-green-600 dark:text-green-400",
  building: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  archived: "bg-zinc-500/10 text-zinc-500",
};

export default function Projects() {
  return (
    <section className="py-6">
      <h2 className="mb-6 text-2xl font-serif text-foreground">
        Projects <span className="text-muted-foreground font-light">#</span>
      </h2>

      <div className="flex flex-col gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group rounded-xl border border-border/50 bg-card p-5 transition-colors hover:border-foreground/30 hover:shadow-sm"
          >
            {/* Title + links */}
            <div className="mb-2 flex items-start justify-between gap-2">
              <h3 className="font-bold text-foreground font-serif">{project.title}</h3>
              <div className="flex shrink-0 items-center gap-2">
                {project.live && (
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                    aria-label="Live site"
                  >
                    <ExternalLink size={15} />
                  </Link>
                )}
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                  aria-label="GitHub repo"
                >
                  <Github size={15} />
                </Link>
              </div>
            </div>

            {/* Description */}
            <p className="mb-3 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            {/* Tags + status */}
            <div className="flex flex-wrap items-center gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border/50 px-2.5 py-0.5 text-xs text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
              <span
                className={`ml-auto rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyle[project.status]}`}
              >
                {project.status === "live"
                  ? "✦ Live"
                  : project.status === "building"
                  ? "⧗ Building"
                  : "Archived"}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Link
          href="/projects"
          className="group flex items-center gap-2 rounded-md border border-dashed border-border/80 px-4 py-2 text-sm text-foreground transition-colors hover:border-foreground/40 hover:bg-muted/30"
        >
          <ArrowUpRight
            size={16}
            className="text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
          view all projects
        </Link>
      </div>
    </section>
  );
}
