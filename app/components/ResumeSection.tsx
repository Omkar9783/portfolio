import { Download } from "lucide-react";
import { personal } from "@/app/data";

export default function ResumeSection() {
  return (
    <section className="py-6">
      <h2 className="mb-6 text-2xl font-serif text-foreground">
        Resume <span className="text-muted-foreground font-light">#</span>
      </h2>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-dashed border-border/80 bg-background/50 p-6">
        <div>
          <p className="font-medium text-foreground">Want to see my full experience?</p>
          <p className="text-sm text-muted-foreground mt-1">
            Download my resume to see my work history, education, and skills in detail.
          </p>
        </div>
        <a
          href={personal.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex shrink-0 items-center gap-2 rounded-md bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
        >
          <Download size={16} className="transition-transform group-hover:-translate-y-0.5" />
          Download Resume
        </a>
      </div>
    </section>
  );
}
