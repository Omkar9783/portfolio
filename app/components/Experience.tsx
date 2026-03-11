import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  bullets: string[];
  link?: string;
}

const experiences: ExperienceItem[] = [
  {
    company: "Your Current Company",
    role: "Full-Stack Developer",
    period: "Jan 2025 – Present",
    location: "Bengaluru, India (Hybrid)",
    current: true,
    link: "https://yourcompany.com",
    bullets: [
      "Built and shipped 3 production features used by 10k+ users",
      "Improved API response time by 40% through query optimization",
      "Led migration from REST to GraphQL for the main product API",
    ],
  },
  {
    company: "Previous Company",
    role: "Junior Developer",
    period: "Jun 2023 – Dec 2024",
    location: "Remote",
    bullets: [
      "Developed reusable React component library adopted across 4 projects",
      "Integrated third-party payment gateways (Razorpay, Stripe)",
      "Wrote unit and integration tests achieving 85% code coverage",
    ],
  },
  {
    company: "Freelance",
    role: "Web Developer",
    period: "Jan 2022 – May 2023",
    location: "Remote",
    bullets: [
      "Delivered 10+ client websites with custom CMS solutions",
      "Specialized in Next.js + Tailwind CSS for performance-focused builds",
    ],
  },
];

export default function Experience() {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-sm font-semibold text-foreground">Experience</h2>
      <div className="flex flex-col gap-5">
        {experiences.map((exp, i) => (
          <div key={i}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              {/* Left */}
              <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-sm text-foreground">
                    {exp.link ? (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        {exp.company}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      exp.company
                    )}
                  </span>
                  {exp.current && (
                    <Badge
                      variant="outline"
                      className="gap-1.5 text-xs font-normal text-green-600 border-green-200 dark:border-green-900 dark:text-green-400 py-0"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                      Working
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{exp.role}</p>
                <ul className="mt-1 flex flex-col gap-1">
                  {exp.bullets.map((b, j) => (
                    <li key={j} className="text-xs text-muted-foreground flex gap-1.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/50" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
              {/* Right */}
              <div className="flex shrink-0 flex-col items-start gap-0.5 text-right sm:items-end">
                <span className="text-xs text-muted-foreground whitespace-nowrap">{exp.period}</span>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{exp.location}</span>
              </div>
            </div>
            {i < experiences.length - 1 && <Separator className="mt-5" />}
          </div>
        ))}
      </div>
    </section>
  );
}
