import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  tags: string[];
  status: "live" | "progress" | "archived";
  github?: string;
  live?: string;
}

const projects: Project[] = [
  {
    title: "DevMetrics Dashboard",
    description:
      "A real-time developer productivity dashboard with GitHub integration, showing commit streaks, PR reviews, and issue velocity across repos.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "GitHub API"],
    status: "live",
    github: "https://github.com/yourusername/devmetrics",
    live: "https://devmetrics.vercel.app",
  },
  {
    title: "AI Code Reviewer",
    description:
      "Automated pull request reviewer using GPT-4 that provides actionable feedback on code quality, security vulnerabilities, and performance bottlenecks.",
    tags: ["Node.js", "OpenAI API", "GitHub Actions", "Express"],
    status: "progress",
    github: "https://github.com/yourusername/ai-reviewer",
  },
  {
    title: "Open Exam Platform",
    description:
      "GATE/CET-style examination system with real-time timer, question palette, auto-submit, and AI-powered performance analytics for students.",
    tags: ["Next.js", "MongoDB", "Redis", "WebSocket", "Tailwind CSS"],
    status: "live",
    github: "https://github.com/yourusername/exam-platform",
    live: "https://openexam.vercel.app",
  },
  {
    title: "Portfolio v1",
    description:
      "First iteration of my personal portfolio built with plain HTML/CSS. A nostalgic reminder of where it all started.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "archived",
    github: "https://github.com/yourusername/portfolio-v1",
  },
];

const statusConfig: Record<
  Project["status"],
  { label: string; className: string }
> = {
  live: {
    label: "live",
    className:
      "text-green-600 border-green-200 dark:text-green-400 dark:border-green-900",
  },
  progress: {
    label: "in progress",
    className:
      "text-amber-600 border-amber-200 dark:text-amber-400 dark:border-amber-900",
  },
  archived: {
    label: "archived",
    className:
      "text-muted-foreground border-border",
  },
};

export default function ProjectsList() {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-semibold text-foreground">Projects</h2>
      <div className="flex flex-col gap-5">
        {projects.map((project, i) => (
          <div key={i}>
            <div className="flex flex-col gap-2">
              {/* Title + status + links */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-medium text-foreground">
                    {project.title}
                  </h3>
                  <Badge
                    variant="outline"
                    className={`text-xs font-normal py-0 ${statusConfig[project.status].className}`}
                  >
                    {statusConfig[project.status].label}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Live demo"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            {i < projects.length - 1 && <Separator className="mt-5" />}
          </div>
        ))}
      </div>
    </section>
  );
}
