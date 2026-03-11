import { Download, FileText } from "lucide-react";
import { personal } from "@/app/data";

export default function ResumePage() {
  return (
    <div className="animate-in fade-in flex flex-col gap-10">
      <div>
        <h1 className="mb-4 text-3xl font-serif text-foreground tracking-tight">Resume</h1>
        <p className="text-muted-foreground leading-relaxed">
          My full work experience, education, and technical background.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-dashed border-border/80 bg-background/50 p-6">
        <div className="flex items-start gap-4">
          <div className="rounded-full bg-muted p-3 mt-1">
            <FileText size={24} className="text-foreground" />
          </div>
          <div>
            <p className="font-medium text-foreground text-lg">Download Full Resume</p>
            <p className="text-sm text-muted-foreground mt-1 max-w-sm">
              Get a detailed PDF version of my work history, qualifications, and complete skill set.
            </p>
          </div>
        </div>
        
        <a
          href={personal.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-foreground px-6 py-3 text-sm font-medium text-background transition-all hover:opacity-90 hover:shadow-md w-full sm:w-auto"
        >
          <Download size={18} className="transition-transform group-hover:-translate-y-1" />
          Download PDF
        </a>
      </div>

      <div className="rounded-xl border border-border/50 bg-card/30 p-8 min-h-[400px] flex items-center justify-center">
        <p className="text-muted-foreground font-mono text-sm text-center">
          [ Optional: Embed your actual PDF or detailed experience here ]
        </p>
      </div>
    </div>
  );
}
