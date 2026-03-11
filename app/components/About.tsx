import { skills } from "@/app/data";
import { 
  SiJavascript, SiTypescript, SiCplusplus, SiReact, SiNextdotjs, SiNodedotjs, 
  SiTailwindcss, SiExpress, SiPostgresql, SiMongodb, SiMongoose, SiPrisma, 
  SiGit, SiGithub, SiPostman, SiDocker, SiRedis 
} from "react-icons/si";
import { Cloud } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  "JavaScript": <SiJavascript size={15} className="text-muted-foreground group-hover:text-[#F7DF1E] transition-colors" />,
  "TypeScript": <SiTypescript size={15} className="text-muted-foreground group-hover:text-[#3178C6] transition-colors" />,
  "C++": <SiCplusplus size={15} className="text-muted-foreground group-hover:text-[#00599C] transition-colors" />,
  "React": <SiReact size={15} className="text-muted-foreground group-hover:text-[#61DAFB] transition-colors" />,
  "Nextjs": <SiNextdotjs size={15} className="text-muted-foreground group-hover:text-foreground transition-colors" />,
  "Nodejs": <SiNodedotjs size={15} className="text-muted-foreground group-hover:text-[#339933] transition-colors" />,
  "Tailwind": <SiTailwindcss size={15} className="text-muted-foreground group-hover:text-[#06B6D4] transition-colors" />,
  "Express": <SiExpress size={15} className="text-muted-foreground group-hover:text-foreground transition-colors" />,
  "Postgres": <SiPostgresql size={15} className="text-muted-foreground group-hover:text-[#4169E1] transition-colors" />,
  "MongoDB": <SiMongodb size={15} className="text-muted-foreground group-hover:text-[#47A248] transition-colors" />,
  "Mongoose": <SiMongoose size={15} className="text-muted-foreground group-hover:text-[#880000] transition-colors" />,
  "Prisma": <SiPrisma size={15} className="text-muted-foreground group-hover:text-[#2D3748] transition-colors" />,
  "Git": <SiGit size={15} className="text-muted-foreground group-hover:text-[#F05032] transition-colors" />,
  "GitHub": <SiGithub size={15} className="text-muted-foreground group-hover:text-foreground transition-colors" />,
  "Postman": <SiPostman size={15} className="text-muted-foreground group-hover:text-[#FF6C37] transition-colors" />,
  "Docker": <SiDocker size={15} className="text-muted-foreground group-hover:text-[#2496ED] transition-colors" />,
  "Redis": <SiRedis size={15} className="text-muted-foreground group-hover:text-[#DC382D] transition-colors" />,
  "AWS": <Cloud size={15} className="text-muted-foreground group-hover:text-[#FF9900] transition-colors" />
};

export default function About() {
  return (
    <section className="py-6">
      <h2 className="mb-6 text-2xl font-serif text-foreground">
        Skills <span className="text-muted-foreground font-light">#</span>
      </h2>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <a
            key={skill.name}
            href={skill.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 rounded-lg border border-dashed border-border/80 bg-background/50 px-4 py-2 text-[13px] font-medium text-foreground transition-all hover:border-foreground/30 hover:bg-muted/30 hover:-translate-y-0.5"
          >
            {iconMap[skill.name] || null}
            {skill.name}
          </a>
        ))}
      </div>
    </section>
  );
}
